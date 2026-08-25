package com.devtrainer.api.modules.task.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.util.UUID;

@Entity
@Table(name = "task_test_cases")
public class TaskTestCase {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "task_id", nullable = false)
    private Task task;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String input;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String expected;

    @Column(name = "is_hidden", nullable = false)
    private boolean hidden;

    protected TaskTestCase() {
    }

    public UUID getId() {
        return id;
    }

    public Task getTask() {
        return task;
    }

    public String getInput() {
        return input;
    }

    public String getExpected() {
        return expected;
    }

    public boolean isHidden() {
        return hidden;
    }
}
