package com.devtrainer.api.modules.task.dto;

import java.util.UUID;

public record TaskTestCaseDto(
        UUID id,
        String input,
        String expected,
        boolean hidden
) {
}
