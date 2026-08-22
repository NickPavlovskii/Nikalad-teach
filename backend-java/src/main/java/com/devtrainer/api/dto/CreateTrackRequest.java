package com.devtrainer.api.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record CreateTrackRequest(
        @Size(max = 64) String id,
        @NotBlank @Size(max = 120) String name,
        @NotBlank @Size(max = 500) String description,
        @Size(max = 32) String accent
) {
}
