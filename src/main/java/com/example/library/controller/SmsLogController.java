package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.SmsLog;
import com.example.library.service.SmsLogService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/sms-logs")
public class SmsLogController {

    private final SmsLogService smsLogService;

    public SmsLogController(SmsLogService smsLogService) {
        this.smsLogService = smsLogService;
    }

    @GetMapping
    public ApiResponse<List<SmsLog>> listAll() {
        return ApiResponse.success(smsLogService.listAll());
    }
}
