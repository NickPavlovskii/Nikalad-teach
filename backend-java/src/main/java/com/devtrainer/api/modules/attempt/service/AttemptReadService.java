package com.devtrainer.api.modules.attempt.service;

import com.devtrainer.api.modules.attempt.dto.DirectionAttemptStatsDto;
import com.devtrainer.api.modules.attempt.repository.QuestionAttemptRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class AttemptReadService {

    private final QuestionAttemptRepository questionAttemptRepository;

    public AttemptReadService(QuestionAttemptRepository questionAttemptRepository) {
        this.questionAttemptRepository = questionAttemptRepository;
    }

    public List<DirectionAttemptStatsDto> questionStatsByDirection(UUID userId) {
        return questionAttemptRepository.statsByDirection(userId).stream()
                .map(view -> new DirectionAttemptStatsDto(
                        view.getDirectionSlug(),
                        view.getDirectionTitle(),
                        view.getTotalAttempts(),
                        view.getCorrectAttempts()
                ))
                .toList();
    }
}
