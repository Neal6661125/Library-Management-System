package com.example.library.controller;

import com.example.library.common.ApiResponse;
import com.example.library.entity.Person;
import com.example.library.service.PersonService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/persons")
public class PersonController {

    private final PersonService personService;

    public PersonController(PersonService personService) {
        this.personService = personService;
    }

    @GetMapping
    public ApiResponse<List<Person>> listAll() {
        return ApiResponse.success(personService.listAll());
    }

    @GetMapping("/{id}")
    public ApiResponse<Person> getById(@PathVariable Long id) {
        return ApiResponse.success(personService.getById(id));
    }

    @PostMapping
    public ApiResponse<Person> create(
            @RequestBody Person person) {
        return ApiResponse.success(personService.create(person));
    }

    @PutMapping("/{id}")
    public ApiResponse<Person> update(
            @PathVariable Long id,
            @RequestBody Person person) {
        return ApiResponse.success(personService.update(id, person));
    }

    @DeleteMapping("/{id}")
    public ApiResponse<Void> delete(@PathVariable Long id) {
        personService.delete(id);
        return ApiResponse.success(null);
    }
}