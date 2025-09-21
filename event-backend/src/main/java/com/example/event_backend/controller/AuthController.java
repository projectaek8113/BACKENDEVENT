package com.example.event_backend.controller;

import org.springframework.web.bind.annotation.*;
import com.example.event_backend.dto.AuthRequest;
import com.example.event_backend.model.User;
import com.example.event_backend.service.UserService;
import com.example.event_backend.service.FileService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final UserService userService;
    private final FileService fileService;

    public AuthController(UserService userService, FileService fileService) {
        this.userService = userService;
        this.fileService = fileService;
    }

    @PostMapping("/signup")
    public ResponseEntity<?> signup(@RequestPart("data") AuthRequest req, @RequestPart(value = "image", required = false) MultipartFile image) throws IOException {
        if (userService.findByEmail(req.getEmail()).isPresent()) {
            return ResponseEntity.badRequest().body("email already in use");
        }
        User u = userService.register(req.getName(), req.getEmail(), req.getPassword(), "USER");
        if (image != null && !image.isEmpty()) {
            String fileId = fileService.store(image, "user-" + u.getId() + "-" + image.getOriginalFilename());
            u.setImageFileId(fileId);
            userService.save(u);
        }
        return ResponseEntity.ok("Signup successful. Your user ID: " + u.getId());
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody AuthRequest req) {
        Optional<User> ou = userService.findByEmail(req.getEmail());
        if (ou.isEmpty()) return ResponseEntity.status(401).body("invalid credentials");
        User u = ou.get();
        if (!userService.checkPassword(req.getPassword(), u.getPassword())) return ResponseEntity.status(401).body("invalid credentials");
        return ResponseEntity.ok("Login successful. Your user ID: " + u.getId());
    }
}
