package com.devtrainer.api.modules.attempt.event;

import com.devtrainer.api.common.domain.AttemptResult;

import java.util.UUID;

public record AttemptSubmittedEvent(
        UUID attemptId,
        UUID userId,
        UUID contentId,
        String contentType,
        AttemptResult result
) {
}
