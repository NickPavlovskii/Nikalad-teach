package com.devtrainer.api.modules.question;

import com.devtrainer.api.config.OpenApiConfig;
import com.devtrainer.api.modules.question.dto.QuestionFilterRequest;
import com.devtrainer.api.modules.question.service.QuestionService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.modulith.test.ApplicationModuleTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import java.util.UUID;

import static org.assertj.core.api.Assertions.assertThat;

@ApplicationModuleTest
@Testcontainers
class QuestionModuleTest {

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
    QuestionService questionService;

    @Test
    void listsFrontendQuestionsInModuleContext() {
        var page = questionService.findPage(new QuestionFilterRequest(
                "frontend", null, null, null, null, null, 0, 20));

        assertThat(page.content()).isNotEmpty();
        assertThat(page.content()).allMatch(question -> "frontend".equals(question.directionSlug()));
    }

    @Test
    void findsSeededQuestionById() {
        var question = questionService.findById(UUID.fromString(OpenApiConfig.DEMO_QUESTION_ID));

        assertThat(question.text()).contains("useEffect");
        assertThat(question.answerFull()).isNotBlank();
    }
}
