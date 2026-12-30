package server.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import server.model.Pdf;

public interface PdfRepository extends JpaRepository<Pdf,Long>{
    Pdf save(Pdf pdf);
    
    void deleteById(Long id);

    List<Pdf> findAll();

    @Query(value = "SELECT p FROM Pdf p ORDER BY p.name")
    List<Pdf> findAllByOrderByName();

    @Query(value = "SELECT p FROM Pdf p ORDER BY p.name DESC")
    List<Pdf> findAllByOrderByNameDesc();

    @Query(value = "SELECT p FROM Pdf p ORDER BY p.numPages")
    List<Pdf> findAllByOrderByPages();

    @Query(value = "SELECT p FROM Pdf p ORDER BY p.numPages DESC")
    List<Pdf> findAllByOrderByPagesDesc();

    @Query(value = "SELECT p FROM Pdf p ORDER BY TO_TIMESTAMP(p.uploadDate, 'DD/MM/YYYY HH24:MI:SS')")
    List<Pdf> findAllByOrderByUploadDate();

    @Query(value = "SELECT p FROM Pdf p ORDER BY TO_TIMESTAMP(p.uploadDate, 'DD/MM/YYYY HH24:MI:SS') DESC")
    List<Pdf> findAllByOrderByUploadDateDesc();

    @Query(value = "SELECT p FROM Pdf p ORDER BY p.size")
    List<Pdf> findAllByOrderBySize();

    @Query(value = "SELECT p FROM Pdf p ORDER BY p.size DESC")
    List<Pdf> findAllByOrderBySizeDesc();
}
