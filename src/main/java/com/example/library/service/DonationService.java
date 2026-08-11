package com.example.library.service;

import com.example.library.entity.Donation;

import java.util.List;

public interface DonationService {

    List<Donation> listAll();

    Donation getById(Long id);

    Donation create(Donation donation);

    Donation approve(Long id, String remark);

    Donation reject(Long id, String remark);

    void delete(Long id);
}
