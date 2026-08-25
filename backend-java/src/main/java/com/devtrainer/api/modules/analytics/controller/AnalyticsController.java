package com.devtrainer.api.modules.analytics.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.common.security.CurrentUser;
import com.devtrainer.api.config.OpenApiConfig;
import com.devtrainer.api.modules.analytics.dto.UserStatsDto;
import com.devtrainer.api.modules.analytics.service.AnalyticsService;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@Hidden // TODO(auth): вернуть в Swagger после OAuth
@RestController
@RequestMapping(ApiPaths.V1 + "/analytics")
@Tag(name = "Analytics", description = "Статистика попыток пользователя")
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    public AnalyticsController(AnalyticsService analyticsService) {
        this.analyticsService = analyticsService;
    }

    @GetMapping("/me")
    @Operation(
            summary = "Моя статистика",
            description = """
                    Агрегация попыток по направлениям.
                    Пока без JWT — передай заголовок `X-User-Id` (demo user из seed).
                    """
    )
    @ApiResponse(
            responseCode = "200",
            description = "OK",
            content = @Content(
                    schema = @Schema(implementation = UserStatsDto.class),
                    examples = @ExampleObject(value = """
                            {
                              "byDirection": [
                                {
                                  "directionSlug": "frontend",
                                  "directionTitle": "Frontend",
                                  "totalAttempts": 3,
                                  "correctAttempts": 2
                                }
                              ],
                              "totalQuestionAttempts": 6
                            }
                            """)
            )
    )
    public UserStatsDto me(
            @Parameter(
                    name = "X-User-Id",
                    in = ParameterIn.HEADER,
                    required = true,
                    description = "UUID пользователя",
                    example = OpenApiConfig.DEMO_USER_ID
            )
            @RequestHeader("X-User-Id") String userIdHeader
    ) {
        return analyticsService.getMyStats(CurrentUser.requireUserId(userIdHeader));
    }
}
