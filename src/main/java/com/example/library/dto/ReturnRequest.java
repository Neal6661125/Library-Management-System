package com.example.library.dto;

import java.util.List;

public class ReturnRequest {

    private Long organizationId;
    private String name;
    private String phoneLast4;
    private List<Long> borrowRecordIds;
    private Long shelfId;
    private Integer shelfLayer;

    public Long getOrganizationId() {
        return organizationId;
    }

    public void setOrganizationId(Long organizationId) {
        this.organizationId = organizationId;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPhoneLast4() {
        return phoneLast4;
    }

    public void setPhoneLast4(String phoneLast4) {
        this.phoneLast4 = phoneLast4;
    }

    public List<Long> getBorrowRecordIds() {
        return borrowRecordIds;
    }

    public void setBorrowRecordIds(List<Long> borrowRecordIds) {
        this.borrowRecordIds = borrowRecordIds;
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
}
