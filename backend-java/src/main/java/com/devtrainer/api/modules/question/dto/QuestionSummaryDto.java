package com.devtrainer.api.modules.question.dto;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import com.devtrainer.api.common.domain.QuestionType;
import io.swagger.v3.oas.annotations.media.Schema;

import java.util.List;
import java.util.UUID;

@Schema(description = "Краткая карточка вопроса для списка")
public record QuestionSummaryDto(
        @Schema(example = "e0000001-0001-4000-8000-000000000001") UUID id,
        @Schema(example = "Чем отличается useEffect от useLayoutEffect?") String text,
        @Schema(example = "useLayoutEffect синхронный до paint.") String answerShort,
        @Schema(example = "frontend") String directionSlug,
        @Schema(example = "react") String stackSlug,
        @Schema(example = "middle") QuestionDifficulty difficulty,
        @Schema(example = "theory") QuestionType type,
        @Schema(example = "[\"yandex\", \"vk\"]") List<String> companySlugs,
        @Schema(example = "[\"hooks\", \"render\"]") List<String> tags
) {
}
