package com.example.library.service;

import com.example.library.entity.SystemParameter;

import java.util.List;

public interface SystemParameterService {

    List<SystemParameter> listAll();

    int getIntValue(String paramName, int defaultValue);

    void updateValue(String paramName, String paramValue);
}
