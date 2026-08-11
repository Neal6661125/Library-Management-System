package com.example.library.service.impl;

import com.example.library.entity.SmsLog;
import com.example.library.mapper.SmsLogMapper;
import com.example.library.service.SmsLogService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SmsLogServiceImpl implements SmsLogService {

    private final SmsLogMapper smsLogMapper;

    public SmsLogServiceImpl(SmsLogMapper smsLogMapper) {
        this.smsLogMapper = smsLogMapper;
    }

    @Override
    public List<SmsLog> listAll() {
        return smsLogMapper.selectAll();
    }

    @Override
    public void send(Long personId, String phone, String type, String content) {
        SmsLog log = new SmsLog();
        log.setPersonId(personId);
        log.setPhone(phone);
        log.setType(type);
        log.setContent(content);
        log.setStatus(0);

        // TODO: 对接短信服务商（如阿里云、腾讯云）
        // 实际发送逻辑放在这里，发送成功后更新 status=1，失败更新 status=2 并记录 failReason
        log.setFailReason("短信服务尚未对接");

        smsLogMapper.insert(log);
    }
}
