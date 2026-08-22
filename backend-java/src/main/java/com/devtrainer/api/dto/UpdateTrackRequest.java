package com.devtrainer.api.dto;

import jakarta.validation.constraints.Size;

public record UpdateTrackRequest(
        @Size(max = 120) String name,
        @Size(max = 500) String description,
        @Size(max = 32) String accent
) {
}
