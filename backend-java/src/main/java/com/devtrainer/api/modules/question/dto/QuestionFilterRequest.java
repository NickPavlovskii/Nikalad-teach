package com.devtrainer.api.modules.question.dto;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import com.devtrainer.api.common.domain.QuestionType;

public record QuestionFilterRequest(
        String direction,
        String stack,
        QuestionDifficulty difficulty,
        QuestionType type,
        String company,
        String search,
        int page,
        int size
) {
    public QuestionFilterRequest {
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
