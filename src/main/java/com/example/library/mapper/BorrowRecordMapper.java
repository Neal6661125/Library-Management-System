package com.example.library.mapper;

import com.example.library.dto.BorrowRecordQuery;
import com.example.library.entity.BorrowRecord;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface BorrowRecordMapper {

    List<BorrowRecord> selectAll();

    BorrowRecord selectById(@Param("id") Long id);

    List<BorrowRecord> selectByCondition(BorrowRecordQuery query);

    int countUnreturnedByPersonId(
        @Param("personId") Long personId);

    int countOverdueByPersonId(
        @Param("personId") Long personId);

    int insert(BorrowRecord borrowRecord);

    int updateReturned(BorrowRecord borrowRecord);

    int updateRenewed(BorrowRecord borrowRecord);

    int updateOverdueStatus();
}
