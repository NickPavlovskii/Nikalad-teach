package com.devtrainer.api.modules.user.dto;

import java.util.UUID;

public record UserProfileDto(
        UUID id,
        String displayName,
        String email,
        String avatarUrl
) {
}
