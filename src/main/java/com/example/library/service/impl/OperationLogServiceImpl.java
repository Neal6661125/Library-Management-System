package com.example.library.service.impl;

import com.example.library.entity.OperationLog;
import com.example.library.mapper.OperationLogMapper;
import com.example.library.service.OperationLogService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OperationLogServiceImpl implements OperationLogService {

    private final OperationLogMapper logMapper;

    public OperationLogServiceImpl(OperationLogMapper logMapper) {
        this.logMapper = logMapper;
    }

    @Override
    public List<OperationLog> listAll() {
        return logMapper.selectAll();
    }

    @Override
    public void record(String operator, String operationType,
                       String targetType, Long targetId,
                       String description) {
        OperationLog log = new OperationLog();
        log.setOperator(operator);
        log.setOperationType(operationType);
        log.setTargetType(targetType);
        log.setTargetId(targetId);
        log.setDescription(description);
        logMapper.insert(log);
    }
}
