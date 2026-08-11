package com.example.library.entity;

import java.time.LocalDateTime;

public class BookCopy {

    private Long id;
    private String bookCode;
    private Long catalogId;
    private Long shelfId;
    private Integer shelfLayer;
    private Integer physicalStatus;
    private Integer shelvingStatus;
    private Integer borrowingStatus;
    private String remark;
    private LocalDateTime createTime;
    private LocalDateTime updateTime;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getBookCode() {
        return bookCode;
    }

    public void setBookCode(String bookCode) {
        this.bookCode = bookCode;
    }

    public Long getCatalogId() {
        return catalogId;
    }

    public void setCatalogId(Long catalogId) {
        this.catalogId = catalogId;
    }

    public Long getShelfId() {
        return shelfId;
    }

    public void setShelfId(Long shelfId) {
        this.shelfId = shelfId;
    }

    public Integer getShelfLayer() {
        return shelfLayer;
    }

    public void setShelfLayer(Integer shelfLayer) {
        this.shelfLayer = shelfLayer;
    }

    public Integer getPhysicalStatus() {
        return physicalStatus;
    }

    public void setPhysicalStatus(Integer physicalStatus) {
        this.physicalStatus = physicalStatus;
    }

    public Integer getShelvingStatus() {
        return shelvingStatus;
    }

    public void setShelvingStatus(Integer shelvingStatus) {
        this.shelvingStatus = shelvingStatus;
    }

    public Integer getBorrowingStatus() {
        return borrowingStatus;
    }

    public void setBorrowingStatus(Integer borrowingStatus) {
        this.borrowingStatus = borrowingStatus;
    }

    public String getRemark() {
        return remark;
    }

    public void setRemark(String remark) {
        this.remark = remark;
    }

    public LocalDateTime getCreateTime() {
        return createTime;
    }

    public void setCreateTime(LocalDateTime createTime) {
        this.createTime = createTime;
    }

    public LocalDateTime getUpdateTime() {
        return updateTime;
    }

    public void setUpdateTime(LocalDateTime updateTime) {
        this.updateTime = updateTime;
    }
}