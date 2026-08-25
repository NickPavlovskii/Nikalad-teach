package com.devtrainer.api.modules.attempt.dto;

import com.devtrainer.api.common.domain.AttemptResult;
import jakarta.validation.constraints.NotNull;

public record SubmitTaskAttemptRequest(
        @NotNull AttemptResult result,
        String shortSolution,
        String fullSolution,
        Integer timeSpentSec
) {
}
