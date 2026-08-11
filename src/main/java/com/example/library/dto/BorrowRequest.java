package com.example.library.dto;

import java.util.List;

public class BorrowRequest {

    private Long organizationId;
    private String name;
    private String phoneLast4;
    private List<Long> bookCopyIds;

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

    public List<Long> getBookCopyIds() {
        return bookCopyIds;
    }

    public void setBookCopyIds(List<Long> bookCopyIds) {
        this.bookCopyIds = bookCopyIds;
    }
}