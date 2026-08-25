package com.devtrainer.api.modules.company.dto;

import java.util.UUID;

public record CompanyDto(
        UUID id,
        String slug,
        String name,
        String logoSrc,
        String description,
        String interviewNote
) {
}
