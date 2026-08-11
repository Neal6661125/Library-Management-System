package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.BookCopy;
import com.example.library.service.BookCopyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/book-copies")
public class BookCopyController {

    private final BookCopyService bookCopyService;

    public BookCopyController(BookCopyService bookCopyService) {
        this.bookCopyService = bookCopyService;
    }

    @GetMapping
    public ApiResponse<List<BookCopy>> listAll() {
        return ApiResponse.success(bookCopyService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<BookCopy> getById(@PathVariable Long id) {
        return ApiResponse.success(bookCopyService.getById(id));
    }

    @PostMapping
    public ApiResponse<BookCopy> create(
            @RequestBody BookCopy bookCopy) {
        return ApiResponse.success(bookCopyService.create(bookCopy));
    }

    @PutMapping("/{id}")
    public ApiResponse<BookCopy> update(
            @PathVariable Long id,
            @RequestBody BookCopy bookCopy) {
        return ApiResponse.success(bookCopyService.update(id, bookCopy));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        bookCopyService.delete(id);
        return ApiResponse.success(null);
    }

    @PostMapping("/{id}/shelve")
    public ApiResponse<BookCopy> shelve(
            @PathVariable Long id,
            @RequestParam Long shelfId,
            @RequestParam Integer shelfLayer) {
        return ApiResponse.success(
                bookCopyService.shelve(id, shelfId, shelfLayer));
    }

    @PostMapping("/{id}/unshelve")
    public ApiResponse<BookCopy> unshelve(@PathVariable Long id) {
        return ApiResponse.success(bookCopyService.unshelve(id));
    }

    @PostMapping("/{id}/lost")
    public ApiResponse<BookCopy> markLost(@PathVariable Long id) {
        return ApiResponse.success(bookCopyService.markLost(id));
    }
}