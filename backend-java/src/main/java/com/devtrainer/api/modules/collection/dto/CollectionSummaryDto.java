package com.devtrainer.api.modules.collection.dto;

import java.util.UUID;

public record CollectionSummaryDto(UUID id, String slug, String title, String description) {
}
