package com.devtrainer.api.modules.task.service;

import com.devtrainer.api.common.dto.PageResponse;
import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.company.entity.Company;
import com.devtrainer.api.modules.task.dto.TaskDetailDto;
import com.devtrainer.api.modules.task.dto.TaskFilterRequest;
import com.devtrainer.api.modules.task.dto.TaskSummaryDto;
import com.devtrainer.api.modules.task.dto.TaskTestCaseDto;
import com.devtrainer.api.modules.task.entity.Task;
import com.devtrainer.api.modules.task.entity.TaskTestCase;
import com.devtrainer.api.modules.task.repository.TaskRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class TaskService {

    private final TaskRepository taskRepository;

    public TaskService(TaskRepository taskRepository) {
        this.taskRepository = taskRepository;
    }

    public PageResponse<TaskSummaryDto> findPage(TaskFilterRequest filter) {
        Page<Task> page = taskRepository.findAll(
                TaskFilterSpecs.from(filter),
                PageRequest.of(filter.page(), filter.size())
        );
        return new PageResponse<>(
                page.getContent().stream().map(this::toSummaryDto).toList(),
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages()
        );
    }

    public TaskDetailDto findById(UUID id) {
        Task task = taskRepository.findById(id)
                .filter(Task::isPublished)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Task not found"));
        return toDetailDto(task);
    }

    public Task findEntityById(UUID id) {
        return taskRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Task not found"));
    }

    public boolean existsById(UUID id) {
        return taskRepository.existsById(id);
    }

    private TaskSummaryDto toSummaryDto(Task task) {
        return new TaskSummaryDto(
                task.getId(),
                task.getTitle(),
                task.getDirection().getSlug(),
                task.getStack().getSlug(),
                task.getDifficulty(),
                task.getCompanies().stream().map(Company::getSlug).sorted().toList()
        );
    }

    private TaskDetailDto toDetailDto(Task task) {
        return new TaskDetailDto(
                task.getId(),
                task.getTitle(),
                task.getDescription(),
                task.getStarterCode(),
                task.getDirection().getSlug(),
                task.getStack().getSlug(),
                task.getDifficulty(),
                task.getCompanies().stream().map(Company::getSlug).sorted().toList(),
                task.getTestCases().stream()
                        .filter(testCase -> !testCase.isHidden())
                        .map(this::toTestCaseDto)
                        .toList()
        );
    }

    private TaskTestCaseDto toTestCaseDto(TaskTestCase testCase) {
        return new TaskTestCaseDto(
                testCase.getId(),
                testCase.getInput(),
                testCase.getExpected(),
                testCase.isHidden()
        );
    }
}
