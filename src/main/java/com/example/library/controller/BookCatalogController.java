package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.BookCatalog;
import com.example.library.service.BookCatalogService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/catalogs")
public class BookCatalogController {

    private final BookCatalogService catalogService;

    public BookCatalogController(BookCatalogService catalogService) {
        this.catalogService = catalogService;
    }

    @GetMapping
    public ApiResponse<List<BookCatalog>> listAll() {
        return ApiResponse.success(catalogService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<BookCatalog> getById(@PathVariable Long id) {
        return ApiResponse.success(catalogService.getById(id));
    }

    @PostMapping
    public ApiResponse<BookCatalog> create(
            @RequestBody BookCatalog catalog) {
        return ApiResponse.success(catalogService.create(catalog));
    }

    @PutMapping("/{id}")
    public ApiResponse<BookCatalog> update(
            @PathVariable Long id,
            @RequestBody BookCatalog catalog) {
        return ApiResponse.success(catalogService.update(id, catalog));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        catalogService.delete(id);
        return ApiResponse.success(null);
    }
}