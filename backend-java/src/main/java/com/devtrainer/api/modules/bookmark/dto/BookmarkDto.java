package com.devtrainer.api.modules.bookmark.dto;

import com.devtrainer.api.common.domain.BookmarkItemType;

import java.time.Instant;
import java.util.UUID;

public record BookmarkDto(
        UUID id,
        BookmarkItemType itemType,
        UUID itemId,
        Instant createdAt
) {
}
