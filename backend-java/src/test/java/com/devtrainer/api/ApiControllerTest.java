package com.devtrainer.api;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.config.OpenApiConfig;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.DynamicPropertyRegistry;
import org.springframework.test.context.DynamicPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.testcontainers.containers.PostgreSQLContainer;
import org.testcontainers.junit.jupiter.Container;
import org.testcontainers.junit.jupiter.Testcontainers;

import static org.hamcrest.Matchers.greaterThan;
import static org.hamcrest.Matchers.hasSize;
import static org.hamcrest.Matchers.notNullValue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
@Testcontainers
class ApiControllerTest {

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

    private final MockMvc mockMvc;

    ApiControllerTest(MockMvc mockMvc) {
        this.mockMvc = mockMvc;
    }

    @Test
    void healthIsOk() throws Exception {
        mockMvc.perform(get(ApiPaths.V1 + "/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.backend").value("java-spring-modular-monolith"));
    }

    @Test
    void listsQuestionsWithPagination() throws Exception {
        mockMvc.perform(get(ApiPaths.V1 + "/questions")
                        .param("direction", "frontend")
                        .param("size", "5"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.content", hasSize(greaterThan(0))))
                .andExpect(jsonPath("$.content[0].directionSlug").value("frontend"));
    }

    @Test
    void returnsQuestionDetailFromSeed() throws Exception {
        mockMvc.perform(get(ApiPaths.V1 + "/questions/" + OpenApiConfig.DEMO_QUESTION_ID))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.answerFull", notNullValue()));
    }

    @Test
    void returns404ForUnknownQuestion() throws Exception {
        mockMvc.perform(get(ApiPaths.V1 + "/questions/00000000-0000-0000-0000-000000000001"))
                .andExpect(status().isNotFound());
    }

    @Test
    void listsCompanies() throws Exception {
        mockMvc.perform(get(ApiPaths.V1 + "/companies"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(greaterThan(0))));
    }

    @Test
    void returnsCompanyBySlug() throws Exception {
        mockMvc.perform(get(ApiPaths.V1 + "/companies/yandex"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.slug").value("yandex"));
    }
}
