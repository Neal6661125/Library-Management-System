package com.example.library.service.impl;

import com.example.library.entity.SystemParameter;
import com.example.library.exception.BusinessException;
import com.example.library.mapper.SystemParameterMapper;
import com.example.library.service.SystemParameterService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class SystemParameterServiceImpl implements SystemParameterService {

    private final SystemParameterMapper parameterMapper;

    public SystemParameterServiceImpl(SystemParameterMapper parameterMapper) {
        this.parameterMapper = parameterMapper;
    }

    @Override
    public List<SystemParameter> listAll() {
        return parameterMapper.selectAll();
    }

    @Override
    public int getIntValue(String paramName, int defaultValue) {
        SystemParameter param = parameterMapper.selectByName(paramName);
        if (param == null || param.getParamValue() == null) {
            return defaultValue;
        }
        try {
            return Integer.parseInt(param.getParamValue());
        } catch (NumberFormatException e) {
            return defaultValue;
        }
    }

    @Override
    public void updateValue(String paramName, String paramValue) {
        SystemParameter param = parameterMapper.selectByName(paramName);
        if (param == null) {
            throw new BusinessException(404, "参数不存在：" + paramName);
        }
        parameterMapper.updateValueByName(paramName, paramValue);
    }
}
