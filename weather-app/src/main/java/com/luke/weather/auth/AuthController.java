package com.luke.weather.auth;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import jakarta.servlet.http.HttpSession;

@RestController
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService){
        this.authService = authService;
    }

    @PostMapping("api/auth/register")
    public RegisterResponse register(@RequestBody RegisterRequest request, HttpSession session){
        RegisterResponse user = authService.register(request);

        return user;
    }

    @PostMapping("/api/auth/login")
    public LoginResponse login(@RequestBody LoginRequest request, HttpSession session){
        LoginResponse user = authService.login(request);
        session.setAttribute("userId", user.id());
        return user;
    }

    @GetMapping("/api/auth/me")
    public LoginResponse me(HttpSession session){
        Long userId = (Long) session.getAttribute("userId");
        if (userId == null ){
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        } 
        return authService.getUser(userId);    
    }

    
}
