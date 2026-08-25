package com.devtrainer.api.modules.direction.dto;

import java.util.UUID;

public record DirectionDto(
        UUID id,
        String slug,
        String title,
        String description,
        String color,
        int sortOrder
) {
}
