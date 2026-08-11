package com.example.library.service.impl;

import com.example.library.entity.BookCopy;
import com.example.library.entity.Shelf;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.BookCatalogMapper;
import com.example.library.mapper.BookCopyMapper;
import com.example.library.mapper.ShelfMapper;
import com.example.library.service.BookCopyService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookCopyServiceImpl implements BookCopyService {

    private final BookCopyMapper bookCopyMapper;
    private final BookCatalogMapper catalogMapper;
    private final ShelfMapper shelfMapper;

    public BookCopyServiceImpl(
            BookCopyMapper bookCopyMapper,
            BookCatalogMapper catalogMapper,
            ShelfMapper shelfMapper) {
        this.bookCopyMapper = bookCopyMapper;
        this.catalogMapper = catalogMapper;
        this.shelfMapper = shelfMapper;
    }

    @Override
    public List<BookCopy> listAll() {
        return bookCopyMapper.selectAll();
    }

    @Override
    public BookCopy getById(Long id) {
        BookCopy bookCopy = bookCopyMapper.selectById(id);

        if (bookCopy == null) {
            throw new BusinessException(404, "实体图书不存在");
        }

        return bookCopy;
    }

    @Override
    public BookCopy create(BookCopy bookCopy) {
        checkCatalog(bookCopy.getCatalogId());
        bookCopyMapper.insert(bookCopy);
        return getById(bookCopy.getId());
    }

    @Override
    public BookCopy update(Long id, BookCopy bookCopy) {
        getById(id);
        checkCatalog(bookCopy.getCatalogId());

        bookCopy.setId(id);
        bookCopyMapper.update(bookCopy);

        return getById(id);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        bookCopyMapper.deleteById(id);
    }

    private void checkCatalog(Long catalogId) {
        if (catalogId == null) {
            throw new BusinessException(400, "必须选择所属书目");
        }

        if (catalogMapper.selectById(catalogId) == null) {
            throw new BusinessException(400, "所属书目不存在");
        }
    }

    @Override
    public BookCopy shelve(Long id, Long shelfId, Integer shelfLayer) {
        if (shelfId == null || shelfLayer == null) {
            throw new BusinessException(400, "上架必须选择书架和层号");
        }

        Shelf shelf = shelfMapper.selectById(shelfId);
        if (shelf == null) {
            throw new BusinessException(400, "书架不存在");
        }
        if (!Integer.valueOf(1).equals(shelf.getStatus())) {
            throw new BusinessException(400, "书架已停用，不能上架");
        }

        BookCopy bookCopy = getById(id);
        if (!Integer.valueOf(0).equals(bookCopy.getPhysicalStatus())) {
            throw new BusinessException(400, "图书状态异常，不能上架");
        }
        if (!Integer.valueOf(0).equals(bookCopy.getBorrowingStatus())) {
            throw new BusinessException(400, "图书已借出或已逾期，不能上架");
        }

        int rows = bookCopyMapper.shelveIfAllowed(id, shelfId, shelfLayer);
        if (rows == 0) {
            throw new BusinessException(400, "上架失败，图书状态可能已变化");
        }

        return getById(id);
    }

    @Override
    public BookCopy unshelve(Long id) {
        BookCopy bookCopy = getById(id);
        if (!Integer.valueOf(1).equals(bookCopy.getShelvingStatus())) {
            throw new BusinessException(400, "图书不在架，不能下架");
        }
        if (!Integer.valueOf(0).equals(bookCopy.getBorrowingStatus())) {
            throw new BusinessException(400, "图书已借出或已逾期，不能下架");
        }

        int rows = bookCopyMapper.unshelveIfAllowed(id);
        if (rows == 0) {
            throw new BusinessException(400, "下架失败，图书状态可能已变化");
        }

        return getById(id);
    }

    @Override
    public BookCopy markLost(Long id) {
        BookCopy bookCopy = getById(id);
        if (!Integer.valueOf(0).equals(bookCopy.getPhysicalStatus())) {
            throw new BusinessException(400, "图书已经不是正常状态，不能标记丢失");
        }
        if (!Integer.valueOf(0).equals(bookCopy.getBorrowingStatus())) {
            throw new BusinessException(400, "图书已借出或已逾期，不能标记丢失");
        }

        int rows = bookCopyMapper.markLostIfAllowed(id);
        if (rows == 0) {
            throw new BusinessException(400, "标记丢失失败，图书状态可能已变化");
        }

        return getById(id);
    }
}