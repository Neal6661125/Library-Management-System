package com.example.library.service;

import com.example.library.entity.BookCategory;

import java.util.List;

public interface BookCategoryService {

    List<BookCategory> listAll();

    BookCategory getById(Long id);

    BookCategory create(BookCategory category);

    BookCategory update(Long id, BookCategory category);

    void delete(Long id);
}