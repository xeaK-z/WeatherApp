package com.luke.weather.auth;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import com.luke.weather.user.User;
import com.luke.weather.user.UserRepository;

@Service
public class AuthService {
    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository){
        this.userRepository = userRepository;
    }

    public LoginResponse login(LoginRequest request){
        User user = userRepository.findByEmail(request.email()).orElse(null);
        if (user == null || !user.getPasswordHash().equals(request.password())){
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return new LoginResponse(user.getId(), user.getEmail());
    }

    public LoginResponse getUser(Long userId) {
        User user = userRepository.findById(userId).orElse(null);
        // TODO - add more conditions
        if (user == null){
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED);
        }
        return new LoginResponse(user.getId(), user.getEmail());
    }

    public RegisterResponse register(RegisterRequest request){
        if (userRepository.existsByEmail(request.email())){
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        }
        User user = new User(request.email(), request.password());
        try{
            user = userRepository.save(user);
            return new RegisterResponse(user.getId(), user.getEmail());
        }
        catch (DataIntegrityViolationException e){
            throw new ResponseStatusException(HttpStatus.CONFLICT);
        }


    }
}
