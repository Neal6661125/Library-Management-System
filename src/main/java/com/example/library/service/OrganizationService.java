package com.example.library.service;

import com.example.library.entity.Organization;

import java.util.List;

public interface OrganizationService {

    List<Organization> listAll();

    Organization getById(Long id);

    Organization create(Organization organization);

    Organization update(Long id, Organization organization);

    void delete(Long id);
}