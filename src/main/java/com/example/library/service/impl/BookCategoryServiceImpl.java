package com.example.library.service.impl;

import com.example.library.entity.BookCategory;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.BookCategoryMapper;
import com.example.library.service.BookCategoryService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookCategoryServiceImpl implements BookCategoryService {

    private final BookCategoryMapper categoryMapper;

    public BookCategoryServiceImpl(BookCategoryMapper categoryMapper) {
        this.categoryMapper = categoryMapper;
    }

    @Override
    public List<BookCategory> listAll() {
        return categoryMapper.selectAll();
    }

    @Override
    public BookCategory getById(Long id) {
        BookCategory category = categoryMapper.selectById(id);

        if (category == null) {
            throw new BusinessException(404, "图书分类不存在");
        }

        return category;
    }

    @Override
    public BookCategory create(BookCategory category) {
        categoryMapper.insert(category);
        return getById(category.getId());
    }

    @Override
    public BookCategory update(Long id, BookCategory category) {
        getById(id);
        category.setId(id);
        categoryMapper.update(category);
        return getById(id);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        categoryMapper.deleteById(id);
    }
}