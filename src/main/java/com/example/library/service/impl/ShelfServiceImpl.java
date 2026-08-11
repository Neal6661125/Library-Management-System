package com.example.library.service.impl;

import com.example.library.entity.Shelf;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.ShelfMapper;
import com.example.library.service.ShelfService;
import com.google.zxing.BarcodeFormat;
import com.google.zxing.EncodeHintType;
import com.google.zxing.client.j2se.MatrixToImageWriter;
import com.google.zxing.common.BitMatrix;
import com.google.zxing.qrcode.QRCodeWriter;
import org.springframework.stereotype.Service;

import java.io.ByteArrayOutputStream;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class ShelfServiceImpl implements ShelfService {

    private final ShelfMapper shelfMapper;

    public ShelfServiceImpl(ShelfMapper shelfMapper) {
        this.shelfMapper = shelfMapper;
    }

    @Override
    public List<Shelf> listAll() {
        return shelfMapper.selectAll();
    }

    @Override
    public Shelf getById(Long id) {
        Shelf shelf = shelfMapper.selectById(id);

        if (shelf == null) {
            throw new BusinessException(404, "书架不存在");
        }

        return shelf;
    }

    @Override
    public Shelf create(Shelf shelf) {
        validate(shelf);

        if (shelf.getQrToken() == null
                || shelf.getQrToken().trim().isEmpty()) {
            shelf.setQrToken(UUID.randomUUID().toString());
        }

        shelfMapper.insert(shelf);
        return getById(shelf.getId());
    }

    @Override
    public Shelf update(Long id, Shelf shelf) {
        Shelf existingShelf = getById(id);
        validate(shelf);

        shelf.setId(id);

        // 更新书架信息时保留原二维码标识
        shelf.setQrToken(existingShelf.getQrToken());

        shelfMapper.update(shelf);
        return getById(id);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        shelfMapper.deleteById(id);
    }

    private void validate(Shelf shelf) {
        if (shelf.getShelfCode() == null
                || shelf.getShelfCode().trim().isEmpty()) {
            throw new BusinessException(400, "书架编号不能为空");
        }

        if (shelf.getName() == null
                || shelf.getName().trim().isEmpty()) {
            throw new BusinessException(400, "书架名称不能为空");
        }

        if (shelf.getLocation() == null
                || shelf.getLocation().trim().isEmpty()) {
            throw new BusinessException(400, "书架地点不能为空");
        }

        if (shelf.getLayerCount() == null) {
            shelf.setLayerCount(1);
        }

        if (shelf.getLayerCount() < 1
                || shelf.getLayerCount() > 4) {
            throw new BusinessException(400, "书架层数必须在1到4层之间");
        }
    }

    @Override
    public byte[] generateQrCode(Long id) {
        Shelf shelf = getById(id);
        String content = "SHELF:" + shelf.getShelfCode();

        try {
            QRCodeWriter writer = new QRCodeWriter();
            Map<EncodeHintType, Object> hints = new HashMap<>();
            hints.put(EncodeHintType.CHARACTER_SET, "UTF-8");
            BitMatrix bitMatrix = writer.encode(content,
                    BarcodeFormat.QR_CODE, 300, 300, hints);

            ByteArrayOutputStream out = new ByteArrayOutputStream();
            MatrixToImageWriter.writeToStream(bitMatrix, "PNG", out);
            return out.toByteArray();
        } catch (Exception e) {
            throw new BusinessException(500, "生成二维码失败");
        }
    }
}