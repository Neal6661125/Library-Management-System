package com.example.library.service.impl;

import com.example.library.entity.Organization;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.OrganizationMapper;
import com.example.library.service.OrganizationService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class OrganizationServiceImpl implements OrganizationService {

    private final OrganizationMapper organizationMapper;

    public OrganizationServiceImpl(
            OrganizationMapper organizationMapper) {
        this.organizationMapper = organizationMapper;
    }

    @Override
    public List<Organization> listAll() {
        return organizationMapper.selectAll();
    }

    @Override
    public Organization getById(Long id) {
        Organization organization = organizationMapper.selectById(id);

        if (organization == null) {
            throw new BusinessException(404, "单位不存在");
        }

        return organization;
    }

    @Override
    public Organization create(Organization organization) {
        validate(organization);

        if (organization.getStatus() == null) {
            organization.setStatus(1);
        }

        organizationMapper.insert(organization);
        return getById(organization.getId());
    }

    @Override
    public Organization update(
            Long id,
            Organization organization) {
        getById(id);
        validate(organization);

        if (organization.getStatus() == null) {
            organization.setStatus(1);
        }

        organization.setId(id);
        organizationMapper.update(organization);

        return getById(id);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        organizationMapper.deleteById(id);
    }

    private void validate(Organization organization) {
        if (organization.getName() == null
                || organization.getName().trim().isEmpty()) {
            throw new BusinessException(400, "单位名称不能为空");
        }
    }
}