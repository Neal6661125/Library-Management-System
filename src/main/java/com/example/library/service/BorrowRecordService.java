package com.example.library.service;

import com.example.library.dto.BorrowRecordQuery;
import com.example.library.dto.BorrowRequest;
import com.example.library.dto.ReturnRequest;
import com.example.library.entity.BorrowRecord;

import java.util.List;

public interface BorrowRecordService {

    List<BorrowRecord> listAll();

    BorrowRecord getById(Long id);

    List<BorrowRecord> search(BorrowRecordQuery query);

    List<BorrowRecord> borrow(BorrowRequest request);

    List<BorrowRecord> returnBooks(ReturnRequest request);

    BorrowRecord renew(Long id);

    int refreshOverdueStatus();
}
