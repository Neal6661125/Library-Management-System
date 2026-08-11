package com.example.library.mapper;

import com.example.library.entity.BookCopy;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface BookCopyMapper {

    List<BookCopy> selectAll();

    BookCopy selectById(@Param("id") Long id);

    int insert(BookCopy bookCopy);

    int update(BookCopy bookCopy);

    int markAsBorrowedIfAvailable(@Param("id") Long id);

    int markAsAvailable(@Param("id") Long id);

    int markOverdueBorrowedCopies();

    int shelveIfAllowed(@Param("id") Long id,
                        @Param("shelfId") Long shelfId,
                        @Param("shelfLayer") Integer shelfLayer);

    int unshelveIfAllowed(@Param("id") Long id);

    int markLostIfAllowed(@Param("id") Long id);

    int deleteById(@Param("id") Long id);

    int countAll();

    int countByShelvingStatus(@Param("status") Integer status);

    int countByBorrowingStatus(@Param("status") Integer status);

    int countByPhysicalStatus(@Param("status") Integer status);
}
