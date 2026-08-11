package com.example.library.dto;

import java.time.LocalDateTime;

public class BorrowRecordQuery {

    private Long personId;
    private Long organizationId;
    private Long bookCopyId;
    private Long borrowShelfId;
    private Integer status;
    private LocalDateTime startTime;
    private LocalDateTime endTime;

    public Long getPersonId() {
        return personId;
    }

    public void setPersonId(Long personId) {
        this.personId = personId;
    }

    public Long getOrganizationId() {
        return organizationId;
    }

    public void setOrganizationId(Long organizationId) {
        this.organizationId = organizationId;
    }

    public Long getBookCopyId() {
        return bookCopyId;
    }

    public void setBookCopyId(Long bookCopyId) {
        this.bookCopyId = bookCopyId;
    }

    public Long getBorrowShelfId() {
        return borrowShelfId;
    }

    public void setBorrowShelfId(Long borrowShelfId) {
        this.borrowShelfId = borrowShelfId;
    }

    public Integer getStatus() {
        return status;
    }

    public void setStatus(Integer status) {
        this.status = status;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }

    public LocalDateTime getEndTime() {
        return endTime;
    }

    public void setEndTime(LocalDateTime endTime) {
        this.endTime = endTime;
    }
}
