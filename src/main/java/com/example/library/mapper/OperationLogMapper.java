package com.example.library.mapper;

import com.example.library.entity.OperationLog;

import java.util.List;

public interface OperationLogMapper {

    List<OperationLog> selectAll();

    int insert(OperationLog log);
}
