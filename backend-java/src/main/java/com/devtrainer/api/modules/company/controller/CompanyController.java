package com.devtrainer.api.modules.company.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.modules.company.dto.CompanyDto;
import com.devtrainer.api.modules.company.service.CompanyService;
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
@RequestMapping(ApiPaths.V1 + "/companies")
@Tag(name = "Companies", description = "Компании и формат собеседования")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    @GetMapping
    @Operation(summary = "Список компаний", description = "yandex, vk, sber, ozon — с description и interviewNote.")
    public List<CompanyDto> list() {
        return companyService.findAll();
    }

    @GetMapping("/{slug}")
    @Operation(summary = "Компания по slug", description = "Пример: `" + ApiPaths.V1 + "/companies/yandex`")
    @ApiResponse(responseCode = "200", description = "Найдена")
    @ApiResponse(responseCode = "404", description = "Компания не найдена")
    public CompanyDto get(
            @Parameter(description = "Slug компании", example = "yandex")
            @PathVariable String slug
    ) {
        return companyService.findBySlug(slug);
    }
}
