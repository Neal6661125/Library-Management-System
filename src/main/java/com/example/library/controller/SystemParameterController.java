package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.SystemParameter;
import com.example.library.service.SystemParameterService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/system-parameters")
public class SystemParameterController {

    private final SystemParameterService parameterService;

    public SystemParameterController(SystemParameterService parameterService) {
        this.parameterService = parameterService;
    }

    @GetMapping
    public ApiResponse<List<SystemParameter>> listAll() {
        return ApiResponse.success(parameterService.listAll());
    }

    @PutMapping("/{paramName}")
    public ApiResponse<Void> update(
            @PathVariable String paramName,
            @RequestParam String paramValue) {
        parameterService.updateValue(paramName, paramValue);
        return ApiResponse.success(null);
    }
}
