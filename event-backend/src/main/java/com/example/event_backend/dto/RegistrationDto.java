package com.example.event_backend.dto;

public class RegistrationDto {
    private String userId;
    private String eventId;
    public RegistrationDto() {}
    public String getUserId() { return userId; }
    public void setUserId(String userId) { this.userId = userId; }
    public String getEventId() { return eventId; }
    public void setEventId(String eventId) { this.eventId = eventId; }
}
