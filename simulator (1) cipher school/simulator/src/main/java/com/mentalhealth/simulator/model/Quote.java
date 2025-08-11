package com.mentalhealth.simulator.model;

import lombok.Data;
import javax.persistence.Entity;
import javax.persistence.Id;

@Data
@Entity
public class Quote {
    @Id
    private Long id;
    private String text;
    private String author;
    private String category;

    public Quote(Long id, String text, String author, String category) {
        this.id = id;
        this.text = text;
        this.author = author;
        this.category = category;
    }
}