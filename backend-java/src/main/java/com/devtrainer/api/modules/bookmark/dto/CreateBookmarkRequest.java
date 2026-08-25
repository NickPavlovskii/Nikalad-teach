package com.devtrainer.api.modules.bookmark.dto;

import com.devtrainer.api.common.domain.BookmarkItemType;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;

import java.util.UUID;

@Schema(description = "Создание закладки")
public record CreateBookmarkRequest(
        @NotNull
        @Schema(description = "Тип материала", example = "question", allowableValues = {
                "question", "task", "article", "video"
        })
        BookmarkItemType itemType,
        @NotNull
        @Schema(description = "UUID материала", example = "e0000001-0001-4000-8000-000000000001")
        UUID itemId
) {
}
