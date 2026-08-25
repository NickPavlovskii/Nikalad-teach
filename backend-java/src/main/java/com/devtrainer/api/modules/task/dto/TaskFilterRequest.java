package com.devtrainer.api.modules.task.dto;

import com.devtrainer.api.common.domain.QuestionDifficulty;

public record TaskFilterRequest(
        String direction,
        String stack,
        QuestionDifficulty difficulty,
        String company,
        int page,
        int size
) {
    public TaskFilterRequest {
        if (page < 0) {
            page = 0;
        }
        if (size <= 0) {
            size = 20;
        }
        if (size > 100) {
            size = 100;
        }
    }
}
