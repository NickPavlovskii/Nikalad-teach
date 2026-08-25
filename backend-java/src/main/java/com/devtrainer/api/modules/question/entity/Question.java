package com.devtrainer.api.modules.question.entity;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import com.devtrainer.api.common.domain.QuestionType;
import com.devtrainer.api.modules.company.entity.Company;
import com.devtrainer.api.modules.direction.entity.Direction;
import com.devtrainer.api.modules.stack.entity.Stack;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.JoinTable;
import jakarta.persistence.ManyToMany;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import org.hibernate.annotations.BatchSize;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;

@Entity
@Table(name = "questions")
public class Question {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "direction_id", nullable = false)
    private Direction direction;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "stack_id", nullable = false)
    private Stack stack;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String text;

    @Column(name = "answer_short", columnDefinition = "TEXT")
    private String answerShort;

    @Column(name = "answer_full", columnDefinition = "TEXT")
    private String answerFull;

    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(nullable = false, columnDefinition = "question_difficulty")
    private QuestionDifficulty difficulty;

    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(nullable = false, columnDefinition = "question_type")
    private QuestionType type;

    @Column(name = "is_published", nullable = false)
    private boolean published = true;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt;

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "question_tags",
            joinColumns = @JoinColumn(name = "question_id"),
            inverseJoinColumns = @JoinColumn(name = "tag_id")
    )
    @BatchSize(size = 20)
    private Set<Tag> tags = new HashSet<>();

    @ManyToMany(fetch = FetchType.LAZY)
    @JoinTable(
            name = "question_companies",
            joinColumns = @JoinColumn(name = "question_id"),
            inverseJoinColumns = @JoinColumn(name = "company_id")
    )
    @BatchSize(size = 20)
    private Set<Company> companies = new HashSet<>();

    protected Question() {
    }

    public UUID getId() {
        return id;
    }

    public Direction getDirection() {
        return direction;
    }

    public Stack getStack() {
        return stack;
    }

    public String getText() {
        return text;
    }

    public String getAnswerShort() {
        return answerShort;
    }

    public String getAnswerFull() {
        return answerFull;
    }

    public QuestionDifficulty getDifficulty() {
        return difficulty;
    }

    public QuestionType getType() {
        return type;
    }

    public boolean isPublished() {
        return published;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }

    public Instant getUpdatedAt() {
        return updatedAt;
    }

    public Set<Tag> getTags() {
        return tags;
    }

    public Set<Company> getCompanies() {
        return companies;
    }
}
