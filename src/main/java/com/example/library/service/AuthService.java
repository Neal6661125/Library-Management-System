package com.example.library.service;

import com.example.library.dto.LoginRequest;
import com.example.library.dto.LoginResponse;

public interface AuthService {

    LoginResponse login(LoginRequest request);
}
