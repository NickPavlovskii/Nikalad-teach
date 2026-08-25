package com.devtrainer.api.modules.task.service;

import com.devtrainer.api.modules.task.dto.TaskFilterRequest;
import com.devtrainer.api.modules.task.repository.TaskRepository;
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
class TaskFilterSpecsIntegrationTest {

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
    TaskRepository taskRepository;

    @Test
    void filtersByDirectionSlugUsingSharedSpecs() {
        var spec = TaskFilterSpecs.from(new TaskFilterRequest(
                "frontend", null, null, null, 0, 100));
        var page = taskRepository.findAll(spec, PageRequest.of(0, 100));

        assertThat(page.getContent())
                .allMatch(task -> "frontend".equals(task.getDirection().getSlug()));
    }
}
