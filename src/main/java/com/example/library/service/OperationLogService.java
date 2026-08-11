package com.example.library.service;

import com.example.library.entity.OperationLog;

import java.util.List;

public interface OperationLogService {

    List<OperationLog> listAll();

    void record(String operator, String operationType,
                String targetType, Long targetId,
                String description);
}
