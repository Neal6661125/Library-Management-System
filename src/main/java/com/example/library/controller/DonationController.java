package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.Donation;
import com.example.library.service.DonationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/donations")
public class DonationController {

    private final DonationService donationService;

    public DonationController(DonationService donationService) {
        this.donationService = donationService;
    }

    @GetMapping
    public ApiResponse<List<Donation>> listAll() {
        return ApiResponse.success(donationService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Donation> getById(@PathVariable Long id) {
        return ApiResponse.success(donationService.getById(id));
    }

    @PostMapping
    public ApiResponse<Donation> create(
            @RequestBody Donation donation) {
        return ApiResponse.success(donationService.create(donation));
    }

    @PostMapping("/{id}/approve")
    public ApiResponse<Donation> approve(
            @PathVariable Long id,
            @RequestParam(required = false) String remark) {
        return ApiResponse.success(
                donationService.approve(id, remark));
    }

    @PostMapping("/{id}/reject")
    public ApiResponse<Donation> reject(
            @PathVariable Long id,
            @RequestParam(required = false) String remark) {
        return ApiResponse.success(
                donationService.reject(id, remark));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        donationService.delete(id);
        return ApiResponse.success(null);
    }
}
