package com.example.library.service;

import com.example.library.entity.SmsLog;

import java.util.List;

public interface SmsLogService {

    List<SmsLog> listAll();

    void send(Long personId, String phone, String type, String content);
}
