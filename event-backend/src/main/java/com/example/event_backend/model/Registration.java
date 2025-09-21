package com.example.event_backend.model;


import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.Instant;

@Document(collection = "registrations")
public class Registration {
    @Id
    private String id;
    private String userId;
    private String eventId;
    private Instant registeredAt;
    public Registration() {}
    public Registration(String userId, String eventId) {
        this.userId = userId;
        this.eventId = eventId;
        this.registeredAt = Instant.now();
    }
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public String getEventId() { return eventId; }
    public void setEventId(String eventId) { this.eventId = eventId; }
    public Instant getRegisteredAt() { return registeredAt; }
    public void setRegisteredAt(Instant registeredAt) { this.registeredAt = registeredAt; }
}
