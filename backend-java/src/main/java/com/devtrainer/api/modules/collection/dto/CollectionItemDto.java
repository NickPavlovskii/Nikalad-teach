package com.devtrainer.api.modules.collection.dto;

import com.devtrainer.api.common.domain.CollectionItemType;

import java.util.UUID;

public record CollectionItemDto(
        CollectionItemType itemType,
        UUID itemId,
        int sortOrder
) {
}
