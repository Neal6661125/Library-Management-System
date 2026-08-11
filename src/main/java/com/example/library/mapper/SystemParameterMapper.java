package com.example.library.mapper;

import com.example.library.entity.SystemParameter;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface SystemParameterMapper {

    List<SystemParameter> selectAll();

    SystemParameter selectByName(@Param("paramName") String paramName);

    int updateValueByName(@Param("paramName") String paramName,
                          @Param("paramValue") String paramValue);
}
