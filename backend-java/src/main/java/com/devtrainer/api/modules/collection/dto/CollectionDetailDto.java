package com.devtrainer.api.modules.collection.dto;

import com.devtrainer.api.common.domain.CollectionItemType;

import java.util.List;
import java.util.UUID;

public record CollectionDetailDto(
        UUID id,
        String slug,
        String title,
        String description,
        List<CollectionItemDto> items
) {
}
