package com.example.library.mapper;

import com.example.library.entity.BookCategory;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface BookCategoryMapper {

    List<BookCategory> selectAll();

    BookCategory selectById(@Param("id") Long id);

    int insert(BookCategory category);

    int update(BookCategory category);

    int deleteById(@Param("id") Long id);
}