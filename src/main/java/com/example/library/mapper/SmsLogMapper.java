package com.example.library.mapper;

import com.example.library.entity.SmsLog;

import java.util.List;

public interface SmsLogMapper {

    List<SmsLog> selectAll();

    int insert(SmsLog smsLog);
}
