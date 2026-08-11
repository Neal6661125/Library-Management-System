package com.example.library.service;

import com.example.library.entity.BookCatalog;

import java.util.List;

public interface BookCatalogService {

    List<BookCatalog> listAll();

    BookCatalog getById(Long id);

    BookCatalog create(BookCatalog catalog);

    BookCatalog update(Long id, BookCatalog catalog);

    void delete(Long id);
}