package com.devtrainer.api.modules.question.dto;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import com.devtrainer.api.common.domain.QuestionType;

import java.util.List;
import java.util.UUID;

public record QuestionDetailDto(
        UUID id,
        String text,
        String answerShort,
        String answerFull,
        String directionSlug,
        String stackSlug,
        QuestionDifficulty difficulty,
        QuestionType type,
        List<String> companySlugs,
        List<String> tags
) {
}
