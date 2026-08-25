package com.devtrainer.api.modules.stack.dto;

import java.util.UUID;

public record StackDto(
        UUID id,
        String slug,
        String title,
        String logoSrc,
        String directionSlug,
        int sortOrder
) {
}
