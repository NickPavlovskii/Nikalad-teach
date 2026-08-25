package com.devtrainer.api.modules.task.controller;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import com.devtrainer.api.common.dto.PageResponse;
import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.modules.task.dto.TaskDetailDto;
import com.devtrainer.api.modules.task.dto.TaskFilterRequest;
import com.devtrainer.api.modules.task.dto.TaskSummaryDto;
import com.devtrainer.api.modules.task.service.TaskService;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.UUID;

@Hidden // TODO: вернуть в Swagger, когда появятся seed-задачи
@RestController
@RequestMapping(ApiPaths.V1 + "/tasks")
@Tag(name = "Tasks", description = "Практические задачи")
public class TaskController {

    private final TaskService taskService;

    public TaskController(TaskService taskService) {
        this.taskService = taskService;
    }

    @GetMapping
    @Operation(
            summary = "Список задач",
            description = "Фильтры как у вопросов: direction, stack, difficulty, company + page/size."
    )
    public PageResponse<TaskSummaryDto> list(
            @Parameter(example = "backend") @RequestParam(required = false) String direction,
            @Parameter(example = "java") @RequestParam(required = false) String stack,
            @Parameter(example = "middle") @RequestParam(required = false) QuestionDifficulty difficulty,
            @Parameter(example = "sber") @RequestParam(required = false) String company,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "20") int size
    ) {
        return taskService.findPage(new TaskFilterRequest(direction, stack, difficulty, company, page, size));
    }

    @GetMapping("/{id}")
    @Operation(summary = "Задача по id")
    @ApiResponse(responseCode = "404", description = "Не найдена")
    public TaskDetailDto get(@PathVariable UUID id) {
        return taskService.findById(id);
    }
}
