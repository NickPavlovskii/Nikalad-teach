package com.devtrainer.api.modules.attempt.dto;

public record DirectionAttemptStatsDto(
        String directionSlug,
        String directionTitle,
        long totalAttempts,
        long correctAttempts
) {
}
