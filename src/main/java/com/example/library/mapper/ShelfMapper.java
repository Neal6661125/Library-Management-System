package com.example.library.mapper;

import com.example.library.entity.Shelf;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface ShelfMapper {

    List<Shelf> selectAll();

    Shelf selectById(@Param("id") Long id);

    int insert(Shelf shelf);

    int update(Shelf shelf);

    int deleteById(@Param("id") Long id);
}