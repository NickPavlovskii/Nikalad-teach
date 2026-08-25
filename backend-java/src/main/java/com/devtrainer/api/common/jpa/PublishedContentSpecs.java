package com.devtrainer.api.common.jpa;

import com.devtrainer.api.common.domain.QuestionDifficulty;
import jakarta.persistence.criteria.JoinType;
import org.springframework.data.jpa.domain.Specification;

public final class PublishedContentSpecs {

    private PublishedContentSpecs() {
    }

    public static <T> Specification<T> isPublished() {
        return (root, query, builder) -> builder.isTrue(root.get("published"));
    }

    public static <T> Specification<T> hasDirectionSlug(String directionSlug) {
        return (root, query, builder) -> builder.equal(root.join("direction").get("slug"), directionSlug);
    }

    public static <T> Specification<T> hasStackSlug(String stackSlug) {
        return (root, query, builder) -> builder.equal(root.join("stack").get("slug"), stackSlug);
    }

    public static <T> Specification<T> hasDifficulty(QuestionDifficulty difficulty) {
        return (root, query, builder) -> builder.equal(root.get("difficulty"), difficulty);
    }

    public static <T> Specification<T> hasCompanySlug(String companySlug) {
        return (root, query, builder) -> {
            query.distinct(true);
            return builder.equal(root.join("companies", JoinType.INNER).get("slug"), companySlug);
        };
    }
}
