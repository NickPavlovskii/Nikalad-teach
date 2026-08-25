package com.devtrainer.api.modules.analytics.dto;

import com.devtrainer.api.modules.attempt.dto.DirectionAttemptStatsDto;

import java.util.List;

public record UserStatsDto(
        List<DirectionAttemptStatsDto> byDirection,
        long totalQuestionAttempts
) {
}
