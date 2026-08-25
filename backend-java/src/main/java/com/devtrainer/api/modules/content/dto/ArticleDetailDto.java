package com.devtrainer.api.modules.content.dto;

import java.time.Instant;
import java.util.UUID;

public record ArticleDetailDto(
        UUID id,
        String slug,
        String title,
        String excerpt,
        String coverSrc,
        String bodyMarkdown,
        String directionSlug,
        Instant publishedAt
) {
}
