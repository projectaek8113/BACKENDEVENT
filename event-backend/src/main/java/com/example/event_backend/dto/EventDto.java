package com.example.event_backend.dto;

import org.springframework.web.multipart.MultipartFile;
import java.time.Instant;

public class EventDto {
    private String id;
    private String name;
    private String description;
    private String organizerId;
    private Instant eventDate;
    private MultipartFile image;
    public EventDto() {}
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getOrganizerId() { return organizerId; }
    public void setOrganizerId(String organizerId) { this.organizerId = organizerId; }
    public Instant getEventDate() { return eventDate; }
    public void setEventDate(Instant eventDate) { this.eventDate = eventDate; }
    public MultipartFile getImage() { return image; }
    public void setImage(MultipartFile image) { this.image = image; }
}
