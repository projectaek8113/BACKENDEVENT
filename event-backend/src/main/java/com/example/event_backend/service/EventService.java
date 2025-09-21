package com.example.event_backend.service;


import com.example.event_backend.model.Event;
import com.example.event_backend.repository.EventRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class EventService {
    private final EventRepository eventRepository;
    public EventService(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }
    public Event create(Event e) { return eventRepository.save(e); }
    public Optional<Event> findById(String id) { return eventRepository.findById(id); }
    public List<Event> findAll() { return eventRepository.findAll(); }
    public List<Event> findByOrganizer(String organizerId) { return eventRepository.findByOrganizerId(organizerId); }
    public Event update(Event e) { return eventRepository.save(e); }
    public void delete(String id) { eventRepository.deleteById(id); }
}
