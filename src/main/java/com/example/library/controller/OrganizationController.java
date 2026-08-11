package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.Organization;
import com.example.library.service.OrganizationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/organizations")
public class OrganizationController {

    private final OrganizationService organizationService;

    public OrganizationController(
            OrganizationService organizationService) {
        this.organizationService = organizationService;
    }

    @GetMapping
    public ApiResponse<List<Organization>> listAll() {
        return ApiResponse.success(organizationService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Organization> getById(
            @PathVariable Long id) {
        return ApiResponse.success(organizationService.getById(id));
    }

    @PostMapping
    public ApiResponse<Organization> create(
            @RequestBody Organization organization) {
        return ApiResponse.success(
                organizationService.create(organization)
        );
    }

    @PutMapping("/{id}")
    public ApiResponse<Organization> update(
            @PathVariable Long id,
            @RequestBody Organization organization) {
        return ApiResponse.success(
                organizationService.update(id, organization)
        );
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        organizationService.delete(id);
        return ApiResponse.success(null);
    }
}