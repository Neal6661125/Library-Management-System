package com.example.library.mapper;

import com.example.library.entity.Person;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface PersonMapper {

    List<Person> selectAll();

    Person selectById(@Param("id") Long id);

    List<Person> selectByOrgAndName(
            @Param("organizationId") Long organizationId,
            @Param("name") String name);

    int insert(Person person);

    int update(Person person);

    int deleteById(@Param("id") Long id);
}