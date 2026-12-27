package server.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;

@Entity
public class Pdf{
    @Id
    @GeneratedValue(strategy=GenerationType.SEQUENCE, generator = "pdf_seq")
    @SequenceGenerator(name = "pdf_seq", sequenceName = "pdf_seq", allocationSize = 1)
    private Long id;

    private String name;
    private String url;
    private String thumbnailUrl;
    private int numPages;
    private String uploadDate;
    private String size;

    protected Pdf(){}
    
    public Pdf(String name, String url, String thumbnailUrl, int numPages, String uploadDate, String size){
        this.name = name;
        this.url = url;
        this.thumbnailUrl = thumbnailUrl;
        this.numPages = numPages;
        this.uploadDate = uploadDate;
        this.size = size;
    }

    public Long getId(){
        return id;
    }

    public void setId(Long id){
        this.id = id;
    }

    public String getName(){
        return name;
    }

    public void setName(String name){
        this.name = name;
    }

    public String getUrl(){
        return url;
    }

    public void setUrl(String url){
        this.url = url;
    }

    public String getThumbnailUrl(){
        return thumbnailUrl;
    }

    public void setThumbnailUrl(String thumbnailUrl){
        this.thumbnailUrl = thumbnailUrl;
    }

    public int getNumPages(){
        return numPages;
    }

    public void setNumPages(int numPages){
        this.numPages = numPages;
    }

    public String getUploadDate(){
        return uploadDate;
    }

    public void setUploadDate(String uploadDate){
        this.uploadDate = uploadDate;
    }

    public String getSize(){
        return size;
    }

    public void setSize(String size){
        this.size = size;
    }
}
