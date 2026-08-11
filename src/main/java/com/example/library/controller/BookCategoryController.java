package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.BookCategory;
import com.example.library.service.BookCategoryService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
public class BookCategoryController {

    private final BookCategoryService categoryService;

    public BookCategoryController(BookCategoryService categoryService) {
        this.categoryService = categoryService;
    }

    @GetMapping
    public ApiResponse<List<BookCategory>> listAll() {
        return ApiResponse.success(categoryService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<BookCategory> getById(@PathVariable Long id) {
        return ApiResponse.success(categoryService.getById(id));
    }

    @PostMapping
    public ApiResponse<BookCategory> create(
            @RequestBody BookCategory category) {
        return ApiResponse.success(categoryService.create(category));
    }

    @PutMapping("/{id}")
    public ApiResponse<BookCategory> update(
            @PathVariable Long id,
            @RequestBody BookCategory category) {
        return ApiResponse.success(categoryService.update(id, category));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        categoryService.delete(id);
        return ApiResponse.success(null);
    }
}