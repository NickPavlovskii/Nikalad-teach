package com.devtrainer.api.modules.attempt.repository;

import com.devtrainer.api.modules.attempt.entity.TaskAttempt;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface TaskAttemptRepository extends JpaRepository<TaskAttempt, UUID> {
}
