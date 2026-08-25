package com.devtrainer.api.modules.stack.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.modules.stack.dto.StackDto;
import com.devtrainer.api.modules.stack.service.StackService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@Tag(name = "Stacks", description = "Стеки внутри направления")
public class StackController {

    private final StackService stackService;

    public StackController(StackService stackService) {
        this.stackService = stackService;
    }

    @GetMapping(ApiPaths.V1 + "/stacks")
    @Operation(
            summary = "Стеки по direction (query)",
            description = "Обязательный query `direction`. Пример: `" + ApiPaths.V1 + "/stacks?direction=frontend`"
    )
    public List<StackDto> list(
            @Parameter(description = "Slug направления", example = "frontend", required = true)
            @RequestParam String direction
    ) {
        return stackService.findByDirectionSlug(direction);
    }

    @GetMapping(ApiPaths.V1 + "/stacks/{slug}")
    @Operation(summary = "Стек по slug + direction")
    @ApiResponse(responseCode = "404", description = "Не найден")
    public StackDto get(
            @Parameter(example = "react") @PathVariable String slug,
            @Parameter(example = "frontend", required = true) @RequestParam String direction
    ) {
        return stackService.findByDirectionAndStackSlug(direction, slug);
    }

    @GetMapping(ApiPaths.V1 + "/directions/{directionSlug}/stacks")
    @Operation(
            summary = "Стеки направления (path)",
            description = "Удобный вариант: `" + ApiPaths.V1 + "/directions/frontend/stacks`"
    )
    public List<StackDto> listByDirection(
            @Parameter(example = "frontend") @PathVariable String directionSlug
    ) {
        return stackService.findByDirectionSlug(directionSlug);
    }
}
