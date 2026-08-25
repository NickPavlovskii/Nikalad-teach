package com.devtrainer.api.modules.content.dto;

import java.time.Instant;
import java.util.UUID;

public record VideoSummaryDto(
        UUID id,
        String slug,
        String title,
        String excerpt,
        String coverSrc,
        Integer durationSec,
        String directionSlug,
        Instant publishedAt
) {
}
