package com.example.library.service;

import com.example.library.entity.BookCopy;

import java.util.List;

public interface BookCopyService {

    List<BookCopy> listAll();

    BookCopy getById(Long id);

    BookCopy create(BookCopy bookCopy);

    BookCopy update(Long id, BookCopy bookCopy);

    void delete(Long id);

    BookCopy shelve(Long id, Long shelfId, Integer shelfLayer);

    BookCopy unshelve(Long id);

    BookCopy markLost(Long id);
}