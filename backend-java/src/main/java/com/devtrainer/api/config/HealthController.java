package com.devtrainer.api.config;

import com.devtrainer.api.dto.HealthResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.V1)
@Tag(name = "Health", description = "Healthcheck и краткий каталог API")
public class HealthController {

    @GetMapping
    @Operation(
            summary = "Каталог эндпоинтов",
            description = "Публичные маршруты. Полная документация — в Swagger UI."
    )
    public ApiCatalogResponse catalog() {
        return new ApiCatalogResponse(
                "Niklad IT",
                "java-spring-modular-monolith",
                List.of(
                        "GET " + ApiPaths.V1 + "/health",
                        "GET " + ApiPaths.V1 + "/directions",
                        "GET " + ApiPaths.V1 + "/stacks?direction=",
                        "GET " + ApiPaths.V1 + "/directions/{slug}/stacks",
                        "GET " + ApiPaths.V1 + "/companies",
                        "GET " + ApiPaths.V1 + "/companies/{slug}",
                        "GET " + ApiPaths.V1 + "/questions",
                        "GET " + ApiPaths.V1 + "/questions/{id}",
                        "GET " + ApiPaths.V1 + "/knowledge/articles",
                        "GET " + ApiPaths.V1 + "/knowledge/articles/{slug}",
                        "GET " + ApiPaths.V1 + "/knowledge/videos",
                        "GET " + ApiPaths.V1 + "/knowledge/videos/{slug}"
                )
        );
    }

    @GetMapping("/health")
    @Operation(summary = "Healthcheck", description = "Возвращает `{ status: ok }` если сервис жив.")
    public HealthResponse health() {
        return new HealthResponse("ok", "Niklad IT", "java-spring-modular-monolith");
    }

    public record ApiCatalogResponse(String app, String backend, List<String> endpoints) {
    }
}
