package com.example.library.service;

import com.example.library.entity.Shelf;

import java.util.List;

public interface ShelfService {

    List<Shelf> listAll();

    Shelf getById(Long id);

    Shelf create(Shelf shelf);

    Shelf update(Long id, Shelf shelf);

    void delete(Long id);

    byte[] generateQrCode(Long id);
}