package com.devtrainer.api.modules.company.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.util.UUID;

@Entity
@Table(name = "companies")
public class Company {

    @Id
    private UUID id;

    @Column(nullable = false, unique = true, length = 80)
    private String slug;

    @Column(nullable = false, length = 150)
    private String name;

    @Column(name = "logo_src")
    private String logoSrc;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "interview_note", columnDefinition = "TEXT")
    private String interviewNote;

    protected Company() {
    }

    public UUID getId() {
        return id;
    }

    public String getSlug() {
        return slug;
    }

    public String getName() {
        return name;
    }

    public String getLogoSrc() {
        return logoSrc;
    }

    public String getDescription() {
        return description;
    }

    public String getInterviewNote() {
        return interviewNote;
    }
}
