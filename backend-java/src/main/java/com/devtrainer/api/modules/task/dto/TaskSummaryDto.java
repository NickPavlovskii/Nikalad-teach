package com.devtrainer.api.modules.task.dto;

import com.devtrainer.api.common.domain.QuestionDifficulty;

import java.util.List;
import java.util.UUID;

public record TaskSummaryDto(
        UUID id,
        String title,
        String directionSlug,
        String stackSlug,
        QuestionDifficulty difficulty,
        List<String> companySlugs
) {
}
