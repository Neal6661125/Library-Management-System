package com.example.library.exception;

import com.example.library.common.ApiResponse;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BusinessException.class)
    public ResponseEntity<ApiResponse<Void>> handleBusinessException(
            BusinessException exception) {

        ApiResponse<Void> response = ApiResponse.failure(
                exception.getCode(),
                exception.getMessage()
        );

        return ResponseEntity
                .status(exception.getCode())
                .body(response);
    }
}