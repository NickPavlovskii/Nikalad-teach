package com.devtrainer.api.common.security;

import com.devtrainer.api.common.exception.ApiException;
import org.springframework.http.HttpStatus;

import java.util.UUID;

public final class CurrentUser {

    private CurrentUser() {
    }

    public static UUID requireUserId(String userIdHeader) {
        if (userIdHeader == null || userIdHeader.isBlank()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "X-User-Id header is required");
        }
        try {
            return UUID.fromString(userIdHeader);
        } catch (IllegalArgumentException exception) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid X-User-Id header");
        }
    }
}
