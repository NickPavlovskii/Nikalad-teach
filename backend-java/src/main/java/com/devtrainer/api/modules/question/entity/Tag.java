package com.devtrainer.api.modules.question.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.util.UUID;

@Entity
@Table(name = "tags")
public class Tag {

    @Id
    private UUID id;

    @Column(nullable = false, unique = true, length = 60)
    private String name;

    protected Tag() {
    }

    public UUID getId() {
        return id;
    }

    public String getName() {
        return name;
    }
}
