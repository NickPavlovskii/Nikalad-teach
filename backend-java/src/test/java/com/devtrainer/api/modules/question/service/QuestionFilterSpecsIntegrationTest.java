package com.devtrainer.api.modules.question.service;

import com.devtrainer.api.modules.question.dto.QuestionFilterRequest;
import com.devtrainer.api.modules.question.repository.QuestionRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.data.domain.PageRequest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest
@Testcontainers
class QuestionFilterSpecsIntegrationTest {

    @Container
    static PostgreSQLContainer<?> postgres = new PostgreSQLContainer<>("postgres:16-alpine")
            .withDatabaseName("devtrainer")
            .withUsername("devtrainer")
            .withPassword("devtrainer");

    @DynamicPropertySource
    static void configureDatasource(DynamicPropertyRegistry registry) {
        registry.add("spring.datasource.url", postgres::getJdbcUrl);
        registry.add("spring.datasource.username", postgres::getUsername);
        registry.add("spring.datasource.password", postgres::getPassword);
    }

    @Autowired
    QuestionRepository questionRepository;

    @Test
    void filtersByDirectionSlug() {
        var spec = QuestionFilterSpecs.from(new QuestionFilterRequest(
                "frontend", null, null, null, null, null, 0, 100));
        var page = questionRepository.findAll(spec, PageRequest.of(0, 100));

        assertThat(page.getContent()).isNotEmpty();
        assertThat(page.getContent())
                .allMatch(question -> "frontend".equals(question.getDirection().getSlug()));
    }

    @Test
    void filtersByCompanySlug() {
        var spec = QuestionFilterSpecs.from(new QuestionFilterRequest(
                null, null, null, null, "yandex", null, 0, 100));
        var page = questionRepository.findAll(spec, PageRequest.of(0, 100));

        assertThat(page.getContent()).isNotEmpty();
        assertThat(page.getContent())
                .allMatch(question -> question.getCompanies().stream()
                        .anyMatch(company -> "yandex".equals(company.getSlug())));
    }

    @Test
    void searchMatchesTagOrText() {
        var spec = QuestionFilterSpecs.from(new QuestionFilterRequest(
                null, null, null, null, null, "hooks", 0, 100));
        var page = questionRepository.findAll(spec, PageRequest.of(0, 100));

        assertThat(page.getContent()).isNotEmpty();
    }
}
