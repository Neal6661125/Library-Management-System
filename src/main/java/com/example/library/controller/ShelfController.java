package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.Shelf;
import com.example.library.service.ShelfService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/shelves")
public class ShelfController {

    private final ShelfService shelfService;

    public ShelfController(ShelfService shelfService) {
        this.shelfService = shelfService;
    }

    @GetMapping
    public ApiResponse<List<Shelf>> listAll() {
        return ApiResponse.success(shelfService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Shelf> getById(@PathVariable Long id) {
        return ApiResponse.success(shelfService.getById(id));
    }

    @PostMapping
    public ApiResponse<Shelf> create(@RequestBody Shelf shelf) {
        return ApiResponse.success(shelfService.create(shelf));
    }

    @PutMapping("/{id}")
    public ApiResponse<Shelf> update(
            @PathVariable Long id,
            @RequestBody Shelf shelf) {
        return ApiResponse.success(shelfService.update(id, shelf));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        shelfService.delete(id);
        return ApiResponse.success(null);
    }

    @GetMapping(value = "/{id}/qr-code", produces = MediaType.IMAGE_PNG_VALUE)
    public byte[] getQrCode(@PathVariable Long id) {
        return shelfService.generateQrCode(id);
    }
}