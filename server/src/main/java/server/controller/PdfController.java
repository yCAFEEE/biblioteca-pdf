package server.controller;

import java.nio.file.Files;
import java.nio.file.Path;
import java.util.List;
import java.util.Map;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import jakarta.annotation.PostConstruct;

import org.springframework.core.io.Resource;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

import server.model.Pdf;
import server.service.PdfService;

@RestController
public class PdfController{
    private final String pdfsDir = "pdfDir/";
    private final Path pdfsDirPath = Path.of(pdfsDir);
    private final PdfService service;

    public PdfController(PdfService service){
        this.service = service;
    }

    @PostConstruct
    public void init(){
        try{
            if(!Files.exists(pdfsDirPath)){
                Files.createDirectory(pdfsDirPath);
            }
        }catch(Exception e){
            e.printStackTrace();
            System.err.println("Erro ao criar a pasta pdfDir/");
        }
    }

    @GetMapping("/pdfs")
    public ResponseEntity<?> listPdfs(@RequestParam(required = false, defaultValue = "az") String sort){
        try{
            List<Pdf> list = service.listPdfs(sort);

            return ResponseEntity.ok(list);
        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", "Erro ao listar os arquivos PDFs"));
        }
    }
    
    @GetMapping(value = "/pdfs/{id}/cover", produces = MediaType.IMAGE_PNG_VALUE)
    public ResponseEntity<?> getPdfCover(@PathVariable Long id){
        try{
            byte[] image = service.getPdfCover(id);

            return ResponseEntity.ok().contentType(MediaType.IMAGE_PNG).body(image);
        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", "Erro ao criar capa do arquivo"));
        }
    }

    @GetMapping(value = "/pdfs/{id}", produces = MediaType.APPLICATION_PDF_VALUE)
    public ResponseEntity<Resource> getPdfFile(@PathVariable Long id){
        try{
            Resource resource = service.getPdfFile(id);

            return ResponseEntity.ok().contentType(MediaType.APPLICATION_PDF).header("Content-Disposition", "inline; filename=\"" + resource.getFilename() + "\"").body(resource);
        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/pdfs")
    public ResponseEntity<?> uploadPdf(@RequestParam MultipartFile file){
        try{
            Pdf pdf = service.uploadPdf(file);

            return ResponseEntity.ok(pdf);
        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", "Erro ao enviar o arquivo"));
        }
    }

    @DeleteMapping("/pdfs/{id}")
    public ResponseEntity<?> deletePdf(@PathVariable Long id){
        try{
            service.deletePdf(id);

            return ResponseEntity.ok(Map.of("message", "Arquivo deletado"));
        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", "Erro ao excluir o arquivo"));
        }
    }

    @PutMapping("/pdfs/{id}")
    public ResponseEntity<?> renamePdf(@PathVariable Long id, @RequestBody Map<String,String> body) {
        try{
            String newName = body.get("newName");
            
            service.renamePdf(id, newName);

            return ResponseEntity.ok(Map.of("message", "Arquivo renomeado"));
        }catch(Exception e){
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("error", "Erro ao renomear arquivo"));
        }
    }
}