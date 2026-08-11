package com.example.library.service.impl;

import com.example.library.entity.BookCatalog;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.BookCatalogMapper;
import com.example.library.service.BookCatalogService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookCatalogServiceImpl implements BookCatalogService {

    private final BookCatalogMapper catalogMapper;

    public BookCatalogServiceImpl(BookCatalogMapper catalogMapper) {
        this.catalogMapper = catalogMapper;
    }

    @Override
    public List<BookCatalog> listAll() {
        return catalogMapper.selectAll();
    }

    @Override
    public BookCatalog getById(Long id) {
        BookCatalog catalog = catalogMapper.selectById(id);

        if (catalog == null) {
            throw new BusinessException(404, "书目不存在");
        }

        return catalog;
    }

    @Override
    public BookCatalog create(BookCatalog catalog) {
        catalogMapper.insert(catalog);
        return getById(catalog.getId());
    }

    @Override
    public BookCatalog update(Long id, BookCatalog catalog) {
        getById(id);
        catalog.setId(id);
        catalogMapper.update(catalog);
        return getById(id);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        catalogMapper.deleteById(id);
    }
}