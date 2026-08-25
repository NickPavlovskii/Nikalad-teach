package com.devtrainer.api.modules.stack.entity;

import com.devtrainer.api.modules.direction.entity.Direction;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.util.UUID;

@Entity
@Table(name = "stacks")
public class Stack {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "direction_id", nullable = false)
    private Direction direction;

    @Column(nullable = false, length = 60)
    private String slug;

    @Column(nullable = false, length = 120)
    private String title;

    @Column(name = "logo_src")
    private String logoSrc;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    protected Stack() {
    }

    public UUID getId() {
        return id;
    }

    public Direction getDirection() {
        return direction;
    }

    public String getSlug() {
        return slug;
    }

    public String getTitle() {
        return title;
    }

    public String getLogoSrc() {
        return logoSrc;
    }

    public int getSortOrder() {
        return sortOrder;
    }
}
