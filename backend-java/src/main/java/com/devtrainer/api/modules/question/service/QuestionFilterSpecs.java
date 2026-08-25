package com.devtrainer.api.modules.question.service;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import com.devtrainer.api.common.domain.QuestionType;
import com.devtrainer.api.common.jpa.PublishedContentSpecs;
import com.devtrainer.api.modules.question.dto.QuestionFilterRequest;
import com.devtrainer.api.modules.question.entity.Question;
import jakarta.persistence.criteria.JoinType;
import org.springframework.data.jpa.domain.Specification;

public final class QuestionFilterSpecs {

    private QuestionFilterSpecs() {
    }

    public static Specification<Question> from(QuestionFilterRequest filter) {
        Specification<Question> spec = Specification.where(PublishedContentSpecs.isPublished());

        if (filter.direction() != null && !filter.direction().isBlank()) {
            spec = spec.and(PublishedContentSpecs.hasDirectionSlug(filter.direction()));
        }
        if (filter.stack() != null && !filter.stack().isBlank()) {
            spec = spec.and(PublishedContentSpecs.hasStackSlug(filter.stack()));
        }
        if (filter.difficulty() != null) {
            spec = spec.and(PublishedContentSpecs.hasDifficulty(filter.difficulty()));
        }
        if (filter.type() != null) {
            spec = spec.and(hasType(filter.type()));
        }
        if (filter.company() != null && !filter.company().isBlank()) {
            spec = spec.and(PublishedContentSpecs.hasCompanySlug(filter.company()));
        }
        if (filter.search() != null && !filter.search().isBlank()) {
            spec = spec.and(matchesSearch(filter.search()));
        }

        return spec;
    }

    private static Specification<Question> hasType(QuestionType type) {
        return (root, query, builder) -> builder.equal(root.get("type"), type);
    }

    private static Specification<Question> matchesSearch(String search) {
        String pattern = "%" + search.toLowerCase() + "%";
        return (root, query, builder) -> {
            query.distinct(true);
            var tagJoin = root.join("tags", JoinType.LEFT);
            return builder.or(
                    builder.like(builder.lower(root.get("text")), pattern),
                    builder.like(builder.lower(tagJoin.get("name")), pattern)
            );
        };
    }
}
