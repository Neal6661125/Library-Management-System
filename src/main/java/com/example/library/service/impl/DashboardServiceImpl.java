package com.example.library.service.impl;

import com.example.library.dto.DashboardStats;
import com.example.library.mapper.BookCatalogMapper;
import com.example.library.mapper.BookCopyMapper;
import com.example.library.service.DashboardService;
import org.springframework.stereotype.Service;

@Service
public class DashboardServiceImpl implements DashboardService {

    private final BookCatalogMapper catalogMapper;
    private final BookCopyMapper bookCopyMapper;

    public DashboardServiceImpl(
            BookCatalogMapper catalogMapper,
            BookCopyMapper bookCopyMapper) {
        this.catalogMapper = catalogMapper;
        this.bookCopyMapper = bookCopyMapper;
    }

    @Override
    public DashboardStats getStats() {
        DashboardStats stats = new DashboardStats();

        stats.setCatalogCount(catalogMapper.countAll());
        stats.setCopyCount(bookCopyMapper.countAll());
        stats.setShelvedCount(
                bookCopyMapper.countByShelvingStatus(1));
        stats.setBorrowedCount(
                bookCopyMapper.countByBorrowingStatus(1));
        stats.setOverdueCount(
                bookCopyMapper.countByBorrowingStatus(2));
        stats.setLostCount(
                bookCopyMapper.countByPhysicalStatus(1));

        return stats;
    }
}
