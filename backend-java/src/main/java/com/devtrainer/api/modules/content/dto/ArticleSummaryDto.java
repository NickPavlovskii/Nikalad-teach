package com.devtrainer.api.modules.content.dto;

import java.time.Instant;
import java.util.UUID;

public record ArticleSummaryDto(
        UUID id,
        String slug,
        String title,
        String excerpt,
        String coverSrc,
        String directionSlug,
        Instant publishedAt
) {
}
