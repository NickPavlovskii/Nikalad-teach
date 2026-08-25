package com.devtrainer.api.modules.attempt.controller;

import com.devtrainer.api.common.security.CurrentUser;
import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.config.OpenApiConfig;
import com.devtrainer.api.modules.attempt.dto.AttemptResponseDto;
import com.devtrainer.api.modules.attempt.dto.SubmitQuestionAttemptRequest;
import com.devtrainer.api.modules.attempt.dto.SubmitTaskAttemptRequest;
import com.devtrainer.api.modules.attempt.service.AttemptService;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@Hidden // TODO(auth): вернуть в Swagger после OAuth
@RestController
@Tag(name = "Attempts", description = "Отправка попыток ответов")
public class AttemptController {

    private final AttemptService attemptService;

    public AttemptController(AttemptService attemptService) {
        this.attemptService = attemptService;
    }

    @PostMapping(ApiPaths.V1 + "/questions/{questionId}/attempts")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(
            summary = "Попытка по вопросу",
            description = """
                    `result`: correct | incorrect | partial.
                    После попытки инвалидируется кэш аналитики GET %s/analytics/me.
                    """.formatted(ApiPaths.V1)
    )
    @ApiResponse(responseCode = "201", description = "Попытка сохранена")
    public AttemptResponseDto submitQuestionAttempt(
            @Parameter(name = "X-User-Id", in = ParameterIn.HEADER, required = true, example = OpenApiConfig.DEMO_USER_ID)
            @RequestHeader("X-User-Id") String userIdHeader,
            @Parameter(example = OpenApiConfig.DEMO_QUESTION_ID) @PathVariable UUID questionId,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                    content = @Content(
                            schema = @Schema(implementation = SubmitQuestionAttemptRequest.class),
                            examples = @ExampleObject(value = """
                                    {
                                      "result": "correct",
                                      "shortSolution": "useLayoutEffect до paint",
                                      "fullSolution": "Синхронно после DOM, до paint — для измерений layout.",
                                      "timeSpentSec": 90
                                    }
                                    """)
                    )
            )
            @Valid @RequestBody SubmitQuestionAttemptRequest request
    ) {
        return attemptService.submitQuestionAttempt(
                CurrentUser.requireUserId(userIdHeader),
                questionId,
                request
        );
    }

    @PostMapping(ApiPaths.V1 + "/tasks/{taskId}/attempts")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Попытка по задаче", description = "Аналогично попытке по вопросу.")
    @ApiResponse(responseCode = "201", description = "Попытка сохранена")
    public AttemptResponseDto submitTaskAttempt(
            @Parameter(name = "X-User-Id", in = ParameterIn.HEADER, required = true, example = OpenApiConfig.DEMO_USER_ID)
            @RequestHeader("X-User-Id") String userIdHeader,
            @PathVariable UUID taskId,
            @Valid @RequestBody SubmitTaskAttemptRequest request
    ) {
        return attemptService.submitTaskAttempt(
                CurrentUser.requireUserId(userIdHeader),
                taskId,
                request
        );
    }
}
