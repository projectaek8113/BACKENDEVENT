





package com.example.event_backend.controller;

import org.springframework.web.bind.annotation.*;
import com.example.event_backend.repository.RegistrationRepository;
import com.example.event_backend.model.Registration;
import com.example.event_backend.service.EventService;
import com.example.event_backend.service.UserService;
import org.springframework.http.ResponseEntity;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/registrations")
public class RegistrationController {
    private final RegistrationRepository registrationRepository;
    private final EventService eventService;

    public RegistrationController(RegistrationRepository registrationRepository, EventService eventService) {
        this.registrationRepository = registrationRepository;
        this.eventService = eventService;
    }

    @PostMapping
    public ResponseEntity<?> register(@RequestBody Registration r, @RequestParam String userId) {
        if (registrationRepository.existsByUserIdAndEventId(userId, r.getEventId())) {
            return ResponseEntity.badRequest().body("already registered");
        }
        Optional.ofNullable(eventService.findById(r.getEventId()).orElse(null)).orElse(null);
        Registration reg = new Registration(userId, r.getEventId());
        Registration saved = registrationRepository.save(reg);
        return ResponseEntity.ok(saved);
    }

    @GetMapping("/me")
    public List<Registration> myRegistrations(@RequestParam String userId) {
        return registrationRepository.findByUserId(userId);
    }

    @GetMapping("/event/{eventId}")
    public List<Registration> getForEvent(@PathVariable String eventId) {
        return registrationRepository.findByEventId(eventId);
    }
}
