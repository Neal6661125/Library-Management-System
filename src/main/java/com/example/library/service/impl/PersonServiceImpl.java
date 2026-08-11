package com.example.library.service.impl;

import com.example.library.entity.Person;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.OrganizationMapper;
import com.example.library.mapper.PersonMapper;
import com.example.library.service.PersonService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PersonServiceImpl implements PersonService {

    private final PersonMapper personMapper;
    private final OrganizationMapper organizationMapper;

    public PersonServiceImpl(
            PersonMapper personMapper,
            OrganizationMapper organizationMapper) {
        this.personMapper = personMapper;
        this.organizationMapper = organizationMapper;
    }

    @Override
    public List<Person> listAll() {
        return personMapper.selectAll();
    }

    @Override
    public Person getById(Long id) {
        Person person = personMapper.selectById(id);

        if (person == null) {
            throw new BusinessException(404, "人员不存在");
        }

        return person;
    }

    @Override
    public Person create(Person person) {
        validate(person);

        if (person.getStatus() == null) {
            person.setStatus(1);
        }

        personMapper.insert(person);
        return getById(person.getId());
    }

    @Override
    public Person update(Long id, Person person) {
        getById(id);
        validate(person);

        if (person.getStatus() == null) {
            person.setStatus(1);
        }

        person.setId(id);
        personMapper.update(person);

        return getById(id);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        personMapper.deleteById(id);
    }

    private void validate(Person person) {
        if (person.getOrganizationId() == null) {
            throw new BusinessException(400, "必须选择所属单位");
        }

        if (organizationMapper.selectById(
                person.getOrganizationId()) == null) {
            throw new BusinessException(400, "所属单位不存在");
        }

        if (person.getName() == null
                || person.getName().trim().isEmpty()) {
            throw new BusinessException(400, "人员姓名不能为空");
        }

        if (person.getPhone() == null
                || person.getPhone().trim().length() < 4) {
            throw new BusinessException(400, "手机号至少需要4位");
        }
    }
}