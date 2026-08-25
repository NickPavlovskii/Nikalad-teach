package com.devtrainer.api.modules.content.entity;

import com.devtrainer.api.modules.direction.entity.Direction;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "articles")
public class Article {

    @Id
    private UUID id;

    @Column(nullable = false, unique = true, length = 150)
    private String slug;

    @Column(nullable = false, length = 250)
    private String title;

    @Column(name = "cover_src")
    private String coverSrc;

    @Column(columnDefinition = "TEXT")
    private String excerpt;

    @Column(name = "body_markdown", nullable = false, columnDefinition = "TEXT")
    private String bodyMarkdown;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "direction_id")
    private Direction direction;

    @Column(name = "published_at")
    private Instant publishedAt;

    protected Article() {
    }

    public UUID getId() {
        return id;
    }

    public String getSlug() {
        return slug;
    }

    public String getTitle() {
        return title;
    }

    public String getCoverSrc() {
        return coverSrc;
    }

    public String getExcerpt() {
        return excerpt;
    }

    public String getBodyMarkdown() {
        return bodyMarkdown;
    }

    public Direction getDirection() {
        return direction;
    }

    public Instant getPublishedAt() {
        return publishedAt;
    }
}
