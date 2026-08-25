package com.devtrainer.api.modules.task.service;

import com.devtrainer.api.common.jpa.PublishedContentSpecs;
import com.devtrainer.api.modules.task.dto.TaskFilterRequest;
import com.devtrainer.api.modules.task.entity.Task;
import org.springframework.data.jpa.domain.Specification;

public final class TaskFilterSpecs {

    private TaskFilterSpecs() {
    }

    public static Specification<Task> from(TaskFilterRequest filter) {
        Specification<Task> spec = Specification.where(PublishedContentSpecs.isPublished());

        if (filter.direction() != null && !filter.direction().isBlank()) {
            spec = spec.and(PublishedContentSpecs.hasDirectionSlug(filter.direction()));
        }
        if (filter.stack() != null && !filter.stack().isBlank()) {
            spec = spec.and(PublishedContentSpecs.hasStackSlug(filter.stack()));
        }
        if (filter.difficulty() != null) {
            spec = spec.and(PublishedContentSpecs.hasDifficulty(filter.difficulty()));
        }
        if (filter.company() != null && !filter.company().isBlank()) {
            spec = spec.and(PublishedContentSpecs.hasCompanySlug(filter.company()));
        }

        return spec;
    }
}
