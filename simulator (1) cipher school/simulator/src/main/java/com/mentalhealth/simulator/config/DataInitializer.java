package com.mentalhealth.simulator.config;

import com.mentalhealth.simulator.model.CalmActivity;
import com.mentalhealth.simulator.model.Quote;
import com.mentalhealth.simulator.repository.CalmActivityRepository;
import com.mentalhealth.simulator.repository.QuoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {
    @Autowired
    private CalmActivityRepository activityRepository;
    @Autowired
    private QuoteRepository quoteRepository;

    @Override
    public void run(String... args) {
        activityRepository.save(new CalmActivity("Deep Breathing", "Inhale for 4 seconds, hold for 4, exhale for 4."));
        activityRepository.save(new CalmActivity("Mindfulness", "Focus on your breath for 5 minutes."));
        quoteRepository.save(new Quote(1L, "You are enough.", "Unknown", "Motivational"));
        quoteRepository.save(new Quote(2L, "Breathe. You’re going to be okay.", "Unknown", "Calming"));
    }
}