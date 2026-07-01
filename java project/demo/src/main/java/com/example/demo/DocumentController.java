package com.example.demo;

import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@CrossOrigin
public class DocumentController {

    private final DocumentRepository repository;

    public DocumentController(DocumentRepository repository) {
        this.repository = repository;
    }

    // GET all documents
    @GetMapping("/documents")
    public List<Document> getAllDocuments() {
        return repository.findAll();
    }

    // ADD new document
    @PostMapping("/documents")
    public Document addDocument(@RequestBody Document document) {
        document.setStatus("Pending");
        return repository.save(document);
    }

    // APPROVE document
    @PutMapping("/approve/{id}")
    public Document approveDocument(@PathVariable Long id) {

        Document doc = repository.findById(id).orElseThrow();

        doc.setStatus("Approved");

        return repository.save(doc);
    }

    // REJECT document
    @PutMapping("/reject/{id}")
    public Document rejectDocument(@PathVariable Long id) {

        Document doc = repository.findById(id).orElseThrow();

        doc.setStatus("Rejected");

        return repository.save(doc);
    }

    // DELETE document
    @DeleteMapping("/documents/{id}")
    public void deleteDocument(@PathVariable Long id) {

        repository.deleteById(id);

    }
}