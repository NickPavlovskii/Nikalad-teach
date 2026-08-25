package com.devtrainer.api.modules.attempt.entity;

import com.devtrainer.api.common.domain.AttemptResult;
import com.devtrainer.api.modules.task.entity.Task;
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
@Table(name = "task_attempts")
public class TaskAttempt {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "task_id", nullable = false)
    private Task task;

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

    protected TaskAttempt() {
    }

    public static TaskAttempt create(
            User user,
            Task task,
            AttemptResult result,
            String shortSolution,
            String fullSolution,
            Integer timeSpentSec
    ) {
        TaskAttempt attempt = new TaskAttempt();
        attempt.id = UUID.randomUUID();
        attempt.user = user;
        attempt.task = task;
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

    public Task getTask() {
        return task;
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
