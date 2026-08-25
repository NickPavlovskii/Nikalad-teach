package com.devtrainer.api.modules.direction.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.modules.direction.dto.DirectionDto;
import com.devtrainer.api.modules.direction.service.DirectionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.V1 + "/directions")
@Tag(name = "Directions", description = "Направления подготовки")
public class DirectionController {

    private final DirectionService directionService;

    public DirectionController(DirectionService directionService) {
        this.directionService = directionService;
    }

    @GetMapping
    @Operation(summary = "Список направлений", description = "frontend, backend, analysis")
    public List<DirectionDto> list() {
        return directionService.findAll();
    }

    @GetMapping("/{slug}")
    @Operation(summary = "Направление по slug")
    @ApiResponse(responseCode = "404", description = "Не найдено")
    public DirectionDto get(
            @Parameter(example = "frontend") @PathVariable String slug
    ) {
        return directionService.findBySlug(slug);
    }
}
