package com.devtrainer.api.common.jpa;

import org.junit.jupiter.api.Test;
import org.springframework.data.jpa.domain.Specification;

import static org.assertj.core.api.Assertions.assertThat;

class PublishedContentSpecsTest {

    @Test
    void buildsNonNullSpecifications() {
        assertThat(PublishedContentSpecs.isPublished()).isNotNull();
        assertThat(PublishedContentSpecs.hasDirectionSlug("frontend")).isNotNull();
        assertThat(PublishedContentSpecs.hasStackSlug("react")).isNotNull();
        assertThat(PublishedContentSpecs.hasDifficulty(null)).isNotNull();
        assertThat(PublishedContentSpecs.hasCompanySlug("yandex")).isNotNull();
    }

    @Test
    void isPublishedReturnsSpecification() {
        Specification<Object> spec = PublishedContentSpecs.isPublished();
        assertThat(spec).isInstanceOf(Specification.class);
    }
}
