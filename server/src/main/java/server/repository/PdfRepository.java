package server.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import server.model.Pdf;

public interface PdfRepository extends JpaRepository<Pdf,Long>{
    Pdf save(Pdf pdf);
    
    void deleteById(Long id);

    List<Pdf> findAll();
}
