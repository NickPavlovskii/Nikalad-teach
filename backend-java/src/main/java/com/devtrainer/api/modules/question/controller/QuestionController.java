package com.devtrainer.api.modules.question.controller;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import com.devtrainer.api.common.domain.QuestionType;
import com.devtrainer.api.common.dto.PageResponse;
import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.config.OpenApiConfig;
import com.devtrainer.api.modules.question.dto.QuestionDetailDto;
import com.devtrainer.api.modules.question.dto.QuestionFilterRequest;
import com.devtrainer.api.modules.question.dto.QuestionSummaryDto;
import com.devtrainer.api.modules.question.service.QuestionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@RestController
@RequestMapping(ApiPaths.V1 + "/questions")
@Tag(name = "Questions", description = "Банк вопросов к собеседованию")
public class QuestionController {

    private final QuestionService questionService;

    public QuestionController(QuestionService questionService) {
        this.questionService = questionService;
    }

    @GetMapping
    @Operation(
            summary = "Список вопросов",
            description = """
                    Пагинированный список с фильтрами.
                    Пример: React + Яндекс → `direction=frontend&stack=react&company=yandex`.
                    Тип `live_coding` (underscore), на фронте это `live-coding`.
                    """
    )
    @ApiResponse(responseCode = "200", description = "Страница вопросов")
    public PageResponse<QuestionSummaryDto> list(
            @Parameter(description = "Slug направления", example = "frontend")
            @RequestParam(required = false) String direction,
            @Parameter(description = "Slug стека", example = "react")
            @RequestParam(required = false) String stack,
            @Parameter(description = "Сложность", example = "middle")
            @RequestParam(required = false) QuestionDifficulty difficulty,
            @Parameter(description = "Тип вопроса", example = "theory")
            @RequestParam(required = false) QuestionType type,
            @Parameter(description = "Slug компании", example = "yandex")
            @RequestParam(required = false) String company,
            @Parameter(description = "Поиск по тексту или тегу", example = "hooks")
            @RequestParam(required = false) String search,
            @Parameter(description = "Номер страницы (с 0)", example = "0")
            @RequestParam(defaultValue = "0") int page,
            @Parameter(description = "Размер страницы", example = "20")
            @RequestParam(defaultValue = "20") int size
    ) {
        return questionService.findPage(new QuestionFilterRequest(
                direction,
                stack,
                difficulty,
                type,
                company,
                search,
                page,
                size
        ));
    }

    @GetMapping("/{id}")
    @Operation(
            summary = "Вопрос по id",
            description = "Полный ответ (`answerFull`) + краткий (`answerShort`)."
    )
    @ApiResponse(
            responseCode = "200",
            description = "Найден",
            content = @Content(
                    schema = @Schema(implementation = QuestionDetailDto.class),
                    examples = @ExampleObject(name = "useEffect", value = """
                            {
                              "id": "e0000001-0001-4000-8000-000000000001",
                              "text": "Чем отличается useEffect от useLayoutEffect?",
                              "answerShort": "useLayoutEffect синхронный до paint.",
                              "answerFull": "useEffect откладывается после paint…",
                              "directionSlug": "frontend",
                              "stackSlug": "react",
                              "difficulty": "middle",
                              "type": "theory",
                              "companySlugs": ["vk", "yandex"],
                              "tags": ["hooks", "render"]
                            }
                            """)
            )
    )
    @ApiResponse(responseCode = "404", description = "Вопрос не найден")
    public QuestionDetailDto get(
            @Parameter(description = "UUID вопроса из seed", example = OpenApiConfig.DEMO_QUESTION_ID)
            @PathVariable UUID id
    ) {
        return questionService.findById(id);
    }
}
