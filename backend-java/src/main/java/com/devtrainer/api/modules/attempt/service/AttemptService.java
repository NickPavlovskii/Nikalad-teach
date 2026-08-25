package com.devtrainer.api.modules.attempt.service;

import com.devtrainer.api.modules.attempt.dto.AttemptResponseDto;
import com.devtrainer.api.modules.attempt.dto.SubmitQuestionAttemptRequest;
import com.devtrainer.api.modules.attempt.dto.SubmitTaskAttemptRequest;
import com.devtrainer.api.modules.attempt.entity.QuestionAttempt;
import com.devtrainer.api.modules.attempt.entity.TaskAttempt;
import com.devtrainer.api.modules.attempt.event.AttemptSubmittedEvent;
import com.devtrainer.api.modules.attempt.repository.QuestionAttemptRepository;
import com.devtrainer.api.modules.attempt.repository.TaskAttemptRepository;
import com.devtrainer.api.modules.question.entity.Question;
import com.devtrainer.api.modules.question.service.QuestionService;
import com.devtrainer.api.modules.task.entity.Task;
import com.devtrainer.api.modules.task.service.TaskService;
import com.devtrainer.api.modules.user.entity.User;
import com.devtrainer.api.modules.user.service.UserService;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

@Service
public class AttemptService {
    private final QuestionAttemptRepository questionAttemptRepository;
    private final TaskAttemptRepository taskAttemptRepository;
    private final UserService userService;
    private final QuestionService questionService;
    private final TaskService taskService;
    private final ApplicationEventPublisher eventPublisher;

    public AttemptService(
            QuestionAttemptRepository questionAttemptRepository,
            TaskAttemptRepository taskAttemptRepository,
            UserService userService,
            QuestionService questionService,
            TaskService taskService,
            ApplicationEventPublisher eventPublisher
    ) {
        this.questionAttemptRepository = questionAttemptRepository;
        this.taskAttemptRepository = taskAttemptRepository;
        this.userService = userService;
        this.questionService = questionService;
        this.taskService = taskService;
        this.eventPublisher = eventPublisher;
    }

    @Transactional
    public AttemptResponseDto submitQuestionAttempt(
            UUID userId,
            UUID questionId,
            SubmitQuestionAttemptRequest request
    ) {
        User user = userService.getReference(userId);
        Question question = questionService.findEntityById(questionId);
        QuestionAttempt attempt = QuestionAttempt.create(
                user,
                question,
                request.result(),
                request.shortSolution(),
                request.fullSolution(),
                request.timeSpentSec()
        );
        QuestionAttempt saved = questionAttemptRepository.save(attempt);
        publishEvent(saved.getId(), userId, questionId, "question", saved.getResult());
        return toDto(saved.getId(), saved.getResult(), saved.getCreatedAt());
    }

    @Transactional
    public AttemptResponseDto submitTaskAttempt(UUID userId, UUID taskId, SubmitTaskAttemptRequest request) {
        User user = userService.getReference(userId);
        Task task = taskService.findEntityById(taskId);
        TaskAttempt attempt = TaskAttempt.create(
                user,
                task,
                request.result(),
                request.shortSolution(),
                request.fullSolution(),
                request.timeSpentSec()
        );
        TaskAttempt saved = taskAttemptRepository.save(attempt);
        publishEvent(saved.getId(), userId, taskId, "task", saved.getResult());
        return toDto(saved.getId(), saved.getResult(), saved.getCreatedAt());
    }

    private void publishEvent(
            UUID attemptId,
            UUID userId,
            UUID contentId,
            String contentType,
            com.devtrainer.api.common.domain.AttemptResult result
    ) {
        eventPublisher.publishEvent(new AttemptSubmittedEvent(attemptId, userId, contentId, contentType, result));
    }

    private AttemptResponseDto toDto(
            UUID id,
            com.devtrainer.api.common.domain.AttemptResult result,
            Instant createdAt
    ) {
        return new AttemptResponseDto(id, result, createdAt);
    }
}
