package com.example.library.service.impl;

import com.example.library.entity.Donation;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.DonationMapper;
import com.example.library.service.DonationService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DonationServiceImpl implements DonationService {

    private final DonationMapper donationMapper;

    public DonationServiceImpl(DonationMapper donationMapper) {
        this.donationMapper = donationMapper;
    }

    @Override
    public List<Donation> listAll() {
        return donationMapper.selectAll();
    }

    @Override
    public Donation getById(Long id) {
        Donation donation = donationMapper.selectById(id);
        if (donation == null) {
            throw new BusinessException(404, "捐赠记录不存在");
        }
        return donation;
    }

    @Override
    public Donation create(Donation donation) {
        if (donation.getBookTitle() == null
                || donation.getBookTitle().trim().isEmpty()) {
            throw new BusinessException(400, "图书名称不能为空");
        }
        if (donation.getQuantity() == null
                || donation.getQuantity() < 1) {
            throw new BusinessException(400, "捐赠数量至少为1");
        }
        donation.setStatus(0);
        donationMapper.insert(donation);
        return getById(donation.getId());
    }

    @Override
    public Donation approve(Long id, String remark) {
        Donation donation = getById(id);
        if (!Integer.valueOf(0).equals(donation.getStatus())) {
            throw new BusinessException(400, "只能审核待处理的捐赠");
        }
        donationMapper.updateStatus(id, 1, remark);
        return getById(id);
    }

    @Override
    public Donation reject(Long id, String remark) {
        Donation donation = getById(id);
        if (!Integer.valueOf(0).equals(donation.getStatus())) {
            throw new BusinessException(400, "只能审核待处理的捐赠");
        }
        donationMapper.updateStatus(id, 2, remark);
        return getById(id);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        donationMapper.deleteById(id);
    }
}
