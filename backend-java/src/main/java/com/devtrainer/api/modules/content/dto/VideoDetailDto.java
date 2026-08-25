package com.devtrainer.api.modules.content.dto;

import java.time.Instant;
import java.util.UUID;

public record VideoDetailDto(
        UUID id,
        String slug,
        String title,
        String excerpt,
        String coverSrc,
        String videoUrl,
        Integer durationSec,
        String directionSlug,
        Instant publishedAt
) {
}
