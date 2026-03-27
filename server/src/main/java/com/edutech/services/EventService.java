package com.edutech.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.edutech.entities.Event;
import com.edutech.entities.EventPlanner;
import com.edutech.repositories.EventPlannerRepository;
import com.edutech.repositories.EventRepository;

@Service
public class EventService {

    @Autowired
    private EventRepository eventRepository;

    @Autowired
    private EventPlannerRepository plannerRepository;

    public Event createEvent(Long plannerId, Event event) {
        EventPlanner planner = plannerRepository.findById(plannerId).orElse(null);
        event.setPlanner(planner);
        return eventRepository.save(event);
    }

    public Event updateEvent(Long eventId, Event updatedEvent) {
        Event event = eventRepository.findById(eventId).orElse(null);
        if (event == null) return null;

        event.setTitle(updatedEvent.getTitle());
        event.setDescription(updatedEvent.getDescription());
        event.setDate(updatedEvent.getDate());
        event.setLocation(updatedEvent.getLocation());
        event.setStatus(updatedEvent.getStatus());
        return eventRepository.save(event);
    }

    public List<Event> getEventsByPlanner(Long plannerId) {
        return eventRepository.findByPlannerId(plannerId);
    }

    public List<Event> getAllEvents() {
        return eventRepository.findAll();
    }

    public Event updateFeedback(Long eventId, String feedback) {
        Event event = eventRepository.findById(eventId).orElse(null);
        if (event == null) return null;

        event.setFeedback(feedback);
        return eventRepository.save(event);
    }
}