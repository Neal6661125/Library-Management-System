package com.example.library.task;

import com.example.library.service.BorrowRecordService;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

@Component
public class OverdueTask {

    private final BorrowRecordService borrowRecordService;

    public OverdueTask(
            BorrowRecordService borrowRecordService) {
        this.borrowRecordService = borrowRecordService;
    }

    @Scheduled(
            cron = "0 0 0 * * *",
            zone = "Asia/Shanghai")
    public void refreshOverdueStatus() {
        borrowRecordService.refreshOverdueStatus();
    }
}