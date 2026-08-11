package com.example.library.mapper;

import com.example.library.entity.BookCatalog;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface BookCatalogMapper {

    List<BookCatalog> selectAll();

    BookCatalog selectById(@Param("id") Long id);

    int insert(BookCatalog catalog);

    int update(BookCatalog catalog);

    int deleteById(@Param("id") Long id);

    int countAll();
}