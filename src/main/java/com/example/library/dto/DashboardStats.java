package com.example.library.dto;

public class DashboardStats {

    private int catalogCount;
    private int copyCount;
    private int shelvedCount;
    private int borrowedCount;
    private int overdueCount;
    private int lostCount;

    public int getCatalogCount() {
        return catalogCount;
    }

    public void setCatalogCount(int catalogCount) {
        this.catalogCount = catalogCount;
    }

    public int getCopyCount() {
        return copyCount;
    }

    public void setCopyCount(int copyCount) {
        this.copyCount = copyCount;
    }

    public int getShelvedCount() {
        return shelvedCount;
    }

    public void setShelvedCount(int shelvedCount) {
        this.shelvedCount = shelvedCount;
    }

    public int getBorrowedCount() {
        return borrowedCount;
    }

    public void setBorrowedCount(int borrowedCount) {
        this.borrowedCount = borrowedCount;
    }

    public int getOverdueCount() {
        return overdueCount;
    }

    public void setOverdueCount(int overdueCount) {
        this.overdueCount = overdueCount;
    }

    public int getLostCount() {
        return lostCount;
    }

    public void setLostCount(int lostCount) {
        this.lostCount = lostCount;
    }
}
