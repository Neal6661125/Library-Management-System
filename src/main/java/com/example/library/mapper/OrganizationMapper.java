package com.example.library.mapper;

import com.example.library.entity.Organization;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface OrganizationMapper {

    List<Organization> selectAll();

    Organization selectById(@Param("id") Long id);

    int insert(Organization organization);

    int update(Organization organization);

    int deleteById(@Param("id") Long id);
}