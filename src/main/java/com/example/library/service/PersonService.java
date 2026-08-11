package com.example.library.service;

import com.example.library.entity.Person;

import java.util.List;

public interface PersonService {

    List<Person> listAll();

    Person getById(Long id);

    Person create(Person person);

    Person update(Long id, Person person);

    void delete(Long id);
}