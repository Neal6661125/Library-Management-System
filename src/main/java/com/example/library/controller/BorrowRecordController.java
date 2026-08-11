package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.dto.BorrowRecordQuery;
import com.example.library.dto.BorrowRequest;
import com.example.library.dto.ReturnRequest;
import com.example.library.entity.BorrowRecord;
import com.example.library.service.BorrowRecordService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/borrow-records")
public class BorrowRecordController {

    private final BorrowRecordService borrowRecordService;

    public BorrowRecordController(BorrowRecordService borrowRecordService) {
        this.borrowRecordService = borrowRecordService;
    }

    @GetMapping
    public ApiResponse<List<BorrowRecord>> listAll() {
        return ApiResponse.success(borrowRecordService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<BorrowRecord> getById(@PathVariable Long id) {
        return ApiResponse.success(borrowRecordService.getById(id));
    }

    @GetMapping("/search")
    public ApiResponse<List<BorrowRecord>> search(BorrowRecordQuery query) {
        return ApiResponse.success(borrowRecordService.search(query));
    }

    @PostMapping("/borrow")
    public ApiResponse<List<BorrowRecord>> borrow(
            @RequestBody BorrowRequest request) {
        return ApiResponse.success(borrowRecordService.borrow(request));
    }

    @PostMapping("/return")
    public ApiResponse<List<BorrowRecord>> returnBooks(
            @RequestBody ReturnRequest request) {
        return ApiResponse.success(
                borrowRecordService.returnBooks(request));
    }

    @PostMapping("/{id}/renew")
    public ApiResponse<BorrowRecord> renew(@PathVariable Long id) {
        return ApiResponse.success(borrowRecordService.renew(id));
    }

    @PostMapping("/refresh-overdue")
    public ApiResponse<Integer> refreshOverdueStatus() {
        return ApiResponse.success(
                borrowRecordService.refreshOverdueStatus());
    }
}
