package com.example.event_backend.controller;

import org.springframework.web.bind.annotation.*;
import com.example.event_backend.model.Event;
import com.example.event_backend.service.EventService;
import com.example.event_backend.service.FileService;
import org.springframework.http.ResponseEntity;
import org.springframework.http.MediaType;
import org.springframework.core.io.Resource;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.time.Instant;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/events")
public class EventController {
    private final EventService eventService;
    private final FileService fileService;

    public EventController(EventService eventService, FileService fileService) {
        this.eventService = eventService;
        this.fileService = fileService;
    }

    @PostMapping(consumes = {"multipart/form-data"})
    public ResponseEntity<?> create(@RequestPart("name") String name,
                                    @RequestPart(value = "description", required = false) String description,
                                    @RequestPart(value = "eventDate", required = false) String eventDateStr,
                                    @RequestPart(value = "image", required = false) MultipartFile image,
                                    @RequestPart("userId") String userId) throws IOException {
        Event e = new Event();
        e.setName(name);
        e.setDescription(description);
        e.setOrganizerId(userId);
        if (eventDateStr != null && !eventDateStr.isBlank()) {
            e.setEventDate(Instant.parse(eventDateStr));
        }
        if (image != null && !image.isEmpty()) {
            String fileId = fileService.store(image, "event-" + name + "-" + image.getOriginalFilename());
            e.setImageFileId(fileId);
        }
        Event saved = eventService.create(e);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public List<Event> list() {
        return eventService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> get(@PathVariable String id) {
        Optional<Event> oe = eventService.findById(id);
        return oe.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PutMapping(path = "/{id}", consumes = {"multipart/form-data"})
    public ResponseEntity<?> update(@PathVariable String id,
                                    @RequestPart(value = "name", required = false) String name,
                                    @RequestPart(value = "description", required = false) String description,
                                    @RequestPart(value = "eventDate", required = false) String eventDateStr,
                                    @RequestPart(value = "image", required = false) MultipartFile image,
                                    @RequestPart("userId") String userId) throws IOException {
        Optional<Event> oe = eventService.findById(id);
        if (oe.isEmpty()) return ResponseEntity.notFound().build();
        Event e = oe.get();
        if (!userId.equals(e.getOrganizerId())) return ResponseEntity.status(403).body("forbidden");
        if (name != null) e.setName(name);
        if (description != null) e.setDescription(description);
        if (eventDateStr != null && !eventDateStr.isBlank()) e.setEventDate(Instant.parse(eventDateStr));
        if (image != null && !image.isEmpty()) {
            if (e.getImageFileId() != null) fileService.delete(e.getImageFileId());
            String fileId = fileService.store(image, "event-" + id + "-" + image.getOriginalFilename());
            e.setImageFileId(fileId);
        }
        Event saved = eventService.update(e);
        return ResponseEntity.ok(saved);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable String id, @RequestParam String userId) {
        Optional<Event> oe = eventService.findById(id);
        if (oe.isEmpty()) return ResponseEntity.notFound().build();
        Event e = oe.get();
        if (!userId.equals(e.getOrganizerId())) return ResponseEntity.status(403).body("forbidden");
        if (e.getImageFileId() != null) fileService.delete(e.getImageFileId());
        eventService.delete(id);
        return ResponseEntity.ok().build();
    }

    // ✅ Serve images
    @GetMapping("/images/{filename}")
    public ResponseEntity<Resource> getImage(@PathVariable String filename) {
        Resource file = fileService.loadAsResource(filename);
        return ResponseEntity.ok()
                .contentType(MediaType.IMAGE_JPEG) // adjust if using PNG etc.
                .body(file);
    }
}
