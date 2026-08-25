package com.devtrainer.api.modules.attempt.dto;

import com.devtrainer.api.common.domain.AttemptResult;

import java.time.Instant;
import java.util.UUID;

public record AttemptResponseDto(
        UUID id,
        AttemptResult result,
        Instant createdAt
) {
}
