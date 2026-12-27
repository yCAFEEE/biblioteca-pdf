package server.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

@Entity
public class Pdf{
    @Id
    @GeneratedValue(strategy=GenerationType.SEQUENCE)
    private Long id;
    private String name;
    private int numPages;
    private String uploadDate;
    private String size;
    
    public Pdf(String name, int numPages, String uploadDate, String size){
        this.name = name;
        this.numPages = numPages;
        this.uploadDate = uploadDate;
        this.size = size;
    }

    public String getName(){
        return name;
    }

    public void setName(String name){
        this.name = name;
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
