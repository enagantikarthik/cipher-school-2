package com.mentalhealth.simulator.model;

import lombok.Data;
import javax.persistence.*;
import java.util.List;

@Data
@Entity
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String username;
    private String email;
    private String password; // Store plain password for simplicity (use hashing in production)
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<MoodTracker> moodHistory;
}