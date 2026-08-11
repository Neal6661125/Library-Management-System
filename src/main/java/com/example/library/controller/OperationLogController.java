package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.OperationLog;
import com.example.library.service.OperationLogService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/operation-logs")
public class OperationLogController {

    private final OperationLogService logService;

    public OperationLogController(OperationLogService logService) {
        this.logService = logService;
    }

    @GetMapping
    public ApiResponse<List<OperationLog>> listAll() {
        return ApiResponse.success(logService.listAll());
    }

    @PostMapping
    public ApiResponse<Void> record(
            @RequestParam String operator,
            @RequestParam String operationType,
            @RequestParam String targetType,
            @RequestParam(required = false) Long targetId,
            @RequestParam String description) {
        logService.record(operator, operationType,
                targetType, targetId, description);
        return ApiResponse.success(null);
    }
}
