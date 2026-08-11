package com.example.library.mapper;

import com.example.library.entity.User;
import org.apache.ibatis.annotations.Param;

public interface UserMapper {

    User selectByUsername(@Param("username") String username);

    int insert(User user);
}
