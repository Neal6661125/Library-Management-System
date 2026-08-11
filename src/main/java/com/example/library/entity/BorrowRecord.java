package com.example.library.entity;

import java.time.LocalDateTime;

public class BorrowRecord {

    private Long id;
    private Long personId;
    private Long organizationId;
    private Long bookCopyId;
    private LocalDateTime borrowTime;
    private LocalDateTime dueTime;
    private LocalDateTime actualReturnTime;
    private Long borrowShelfId;
    private Integer borrowShelfLayer;
    private Long returnShelfId;
    private Integer returnShelfLayer;
    private Integer status;
    private Integer renewCount;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getPersonId() { return personId; }
    public void setPersonId(Long personId) { this.personId = personId; }
    public Long getOrganizationId() { return organizationId; }
    public void setOrganizationId(Long organizationId) { this.organizationId = organizationId; }
    public Long getBookCopyId() { return bookCopyId; }
    public void setBookCopyId(Long bookCopyId) { this.bookCopyId = bookCopyId; }
    public LocalDateTime getBorrowTime() { return borrowTime; }
    public void setBorrowTime(LocalDateTime borrowTime) { this.borrowTime = borrowTime; }
    public LocalDateTime getDueTime() { return dueTime; }
    public void setDueTime(LocalDateTime dueTime) { this.dueTime = dueTime; }
    public LocalDateTime getActualReturnTime() { return actualReturnTime; }
    public void setActualReturnTime(LocalDateTime actualReturnTime) { this.actualReturnTime = actualReturnTime; }
    public Long getBorrowShelfId() { return borrowShelfId; }
    public void setBorrowShelfId(Long borrowShelfId) { this.borrowShelfId = borrowShelfId; }
    public Integer getBorrowShelfLayer() { return borrowShelfLayer; }
    public void setBorrowShelfLayer(Integer borrowShelfLayer) { this.borrowShelfLayer = borrowShelfLayer; }
    public Long getReturnShelfId() { return returnShelfId; }
    public void setReturnShelfId(Long returnShelfId) { this.returnShelfId = returnShelfId; }
    public Integer getReturnShelfLayer() { return returnShelfLayer; }
    public void setReturnShelfLayer(Integer returnShelfLayer) { this.returnShelfLayer = returnShelfLayer; }
    public Integer getStatus() { return status; }
    public void setStatus(Integer status) { this.status = status; }
    public Integer getRenewCount() { return renewCount; }
    public void setRenewCount(Integer renewCount) { this.renewCount = renewCount; }
    public LocalDateTime getCreateTime() { return createTime; }
    public void setCreateTime(LocalDateTime createTime) { this.createTime = createTime; }
    public LocalDateTime getUpdateTime() { return updateTime; }
    public void setUpdateTime(LocalDateTime updateTime) { this.updateTime = updateTime; }
}
