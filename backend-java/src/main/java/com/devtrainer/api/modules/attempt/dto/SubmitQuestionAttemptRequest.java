package com.devtrainer.api.modules.attempt.dto;

import com.devtrainer.api.common.domain.AttemptResult;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

@Schema(description = "Тело попытки ответа на вопрос")
public record SubmitQuestionAttemptRequest(
        @NotNull
        @Schema(description = "Итог попытки", example = "correct", allowableValues = {
                "correct", "incorrect", "partial"
        })
        AttemptResult result,
        @Schema(example = "useLayoutEffect до paint") String shortSolution,
        @Schema(example = "Синхронно после DOM-мутаций, до paint.") String fullSolution,
        @Schema(description = "Время в секундах", example = "90") Integer timeSpentSec
) {
}
