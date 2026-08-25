package com.devtrainer.api.modules.attempt.entity;

import com.devtrainer.api.common.domain.AttemptResult;
import com.devtrainer.api.modules.question.entity.Question;
import com.devtrainer.api.modules.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "question_attempts")
public class QuestionAttempt {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "question_id", nullable = false)
    private Question question;

    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(nullable = false, columnDefinition = "attempt_result")
    private AttemptResult result;

    @Column(name = "short_solution", columnDefinition = "TEXT")
    private String shortSolution;

    @Column(name = "full_solution", columnDefinition = "TEXT")
    private String fullSolution;

    @Column(name = "time_spent_sec")
    private Integer timeSpentSec;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected QuestionAttempt() {
    }

    public static QuestionAttempt create(
            User user,
            Question question,
            AttemptResult result,
            String shortSolution,
            String fullSolution,
            Integer timeSpentSec
    ) {
        QuestionAttempt attempt = new QuestionAttempt();
        attempt.id = UUID.randomUUID();
        attempt.user = user;
        attempt.question = question;
        attempt.result = result;
        attempt.shortSolution = shortSolution;
        attempt.fullSolution = fullSolution;
        attempt.timeSpentSec = timeSpentSec;
        attempt.createdAt = Instant.now();
        return attempt;
    }

    public UUID getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public Question getQuestion() {
        return question;
    }

    public AttemptResult getResult() {
        return result;
    }

    public String getShortSolution() {
        return shortSolution;
    }

    public String getFullSolution() {
        return fullSolution;
    }

    public Integer getTimeSpentSec() {
        return timeSpentSec;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
