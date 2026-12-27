package server.service;

import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.FileNotFoundException;
import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

import javax.imageio.ImageIO;

import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.springframework.core.io.FileSystemResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import server.model.Pdf;
import server.repository.PdfRepository;

@Service
public class PdfService{
    private final String pdfsDir = "pdfDir/";
    private final Path pdfsDirPath = Path.of(pdfsDir);
    private final PdfRepository repository;
    
    public PdfService(PdfRepository repository){
        this.repository = repository;
    }

    public List<Pdf> listPdfs(){
        return repository.findAll();
    }

    public byte[] getPdfCover(Long id) throws IOException{
        Pdf pdf = repository.findById(id).orElseThrow(() -> new FileNotFoundException("Arquivo não encontrado"));

        String fileName = pdf.getName();

        Path targetPath = pdfsDirPath.resolve(fileName).normalize();

        if(!targetPath.startsWith(pdfsDirPath) || !Files.exists(targetPath)){
            throw new IllegalArgumentException("Diretório inválido");
        }

        try(PDDocument document = Loader.loadPDF(targetPath.toFile())){
            if(document.getNumberOfPages() == 0){
                throw new IllegalArgumentException("O arquivo não possui páginas");
            }

            PDFRenderer pdfRenderer = new PDFRenderer(document);
            BufferedImage img = pdfRenderer.renderImageWithDPI(0, 90);

            ByteArrayOutputStream baos = new ByteArrayOutputStream();
            ImageIO.write(img, "PNG", baos);

            return baos.toByteArray();
        }
    }

    public Resource getPdfFile(Long id) throws IOException{
        Pdf pdf = repository.findById(id).orElseThrow(() -> new FileNotFoundException("Arquivo não encontrado"));

        String fileName = pdf.getName();

        Path basePath = pdfsDirPath.toAbsolutePath().normalize();
        Path targetPath = basePath.resolve(fileName).normalize();

        if(!targetPath.startsWith(basePath) || !Files.exists(targetPath)){
            throw new IllegalArgumentException("Diretório inválido");
        }

        return new FileSystemResource(targetPath);
    }

    public Pdf uploadPdf(MultipartFile file) throws IOException{
        String name = file.getOriginalFilename();
        if(name == null || name.isBlank()){
            throw new IllegalArgumentException("Nome do arquivo não pode ser vazio");
        }

        String encodedName = URLEncoder.encode(name, StandardCharsets.UTF_8).replace("+", "%20");
        String url = "pdfs/" + encodedName;

        String thumbnailUrl = "http://localhost:8080/pdfs/" + encodedName + "/cover";

        Files.copy(file.getInputStream(), pdfsDirPath.resolve(name), StandardCopyOption.REPLACE_EXISTING);

        int pagesCount = 0;
        try(PDDocument fileDocument = Loader.loadPDF(pdfsDirPath.resolve(name).toFile())){
            pagesCount = fileDocument.getNumberOfPages();
        }

        LocalDateTime curDateTime = LocalDateTime.now();
        String uploadDate = curDateTime.format(DateTimeFormatter.ofPattern("dd-MM-yyyy HH:mm"));

        long fileSizeBytes = file.getSize();
        String fileSize = new String();

        if(fileSizeBytes / 1000000 < 1){
            fileSize = String.valueOf(fileSizeBytes / 1000) + "KB";
        }else{
            fileSize = String.valueOf(fileSizeBytes / 1000000) + "MB";
        }

        Pdf pdf = new Pdf(name, url, thumbnailUrl, pagesCount, uploadDate, fileSize);
        return repository.save(pdf);
    }

    public void deletePdf(Long id) throws IOException{
        Pdf pdf = repository.findById(id).orElseThrow(() -> new FileNotFoundException("Arquivo não encontrado"));
        
        String fileName = pdf.getName();
        
        Path targetPath = pdfsDirPath.resolve(fileName).normalize();
        if(!targetPath.startsWith(pdfsDirPath)){
            throw new IllegalArgumentException("Diretório inválido");
        }
        
        // Deleta o arquivo na pasta pdfDir/
        Files.deleteIfExists(targetPath);

        // Deleta o arquivo no banco de dados
        repository.deleteById(id);
    }

    public void renamePdf(Long id, String newName) throws IOException{
        Pdf pdf = repository.findById(id).orElseThrow(() -> new FileNotFoundException("Arquivo não encontrado"));

        if(!newName.toLowerCase().endsWith(".pdf")){
            newName += ".pdf";
        }

        String originalName = pdf.getName();
        
        String newEncodedName = URLEncoder.encode(newName, StandardCharsets.UTF_8).replace("+", "%20");
        String newUrl = "pdfs/" + newEncodedName;
        String newThumbnailUrl = "http://localhost:8080/pdfs/" + newEncodedName + "/cover";
        
        Path sourcePath = pdfsDirPath.resolve(originalName).normalize();
        Path targetPath = pdfsDirPath.resolve(newName).normalize();
        if(!sourcePath.startsWith(pdfsDirPath) || !targetPath.startsWith(pdfsDirPath)){
            throw new IllegalArgumentException("Diretório inválido");
        }
        
        // Aplica as modificações no arquivo na pasta pdfDir/
        Files.move(sourcePath, targetPath);
        
        // Aplica as modificações no arquivo no banco de dados
        pdf.setName(newName);
        pdf.setUrl(newUrl);
        pdf.setThumbnailUrl(newThumbnailUrl);
        repository.save(pdf);
    }
}
