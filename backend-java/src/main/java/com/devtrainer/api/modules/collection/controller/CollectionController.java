package com.devtrainer.api.modules.collection.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.modules.collection.dto.CollectionDetailDto;
import com.devtrainer.api.modules.collection.dto.CollectionSummaryDto;
import com.devtrainer.api.modules.collection.service.CollectionService;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@Hidden // TODO: вернуть в Swagger, когда появятся seed-подборки
@RestController
@RequestMapping(ApiPaths.V1 + "/collections")
@Tag(name = "Collections", description = "Редакторские подборки материалов")
public class CollectionController {

    private final CollectionService collectionService;

    public CollectionController(CollectionService collectionService) {
        this.collectionService = collectionService;
    }

    @GetMapping
    @Operation(summary = "Список подборок")
    public List<CollectionSummaryDto> list() {
        return collectionService.findAll();
    }

    @GetMapping("/{slug}")
    @Operation(summary = "Подборка по slug")
    @ApiResponse(responseCode = "404", description = "Не найдена")
    public CollectionDetailDto get(
            @Parameter(description = "Slug подборки") @PathVariable String slug
    ) {
        return collectionService.findBySlug(slug);
    }
}
