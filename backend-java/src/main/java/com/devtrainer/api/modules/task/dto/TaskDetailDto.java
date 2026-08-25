package com.devtrainer.api.modules.task.dto;

import com.devtrainer.api.common.domain.QuestionDifficulty;

import java.util.List;
import java.util.UUID;

public record TaskDetailDto(
        UUID id,
        String title,
        String description,
        String starterCode,
        String directionSlug,
        String stackSlug,
        QuestionDifficulty difficulty,
        List<String> companySlugs,
        List<TaskTestCaseDto> testCases
) {
}
