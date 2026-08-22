package com.devtrainer.api;

import com.devtrainer.api.dto.CreateTrackRequest;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.delete;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@SpringBootTest
@AutoConfigureMockMvc
class ApiControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void healthIsOk() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.backend").value("java-spring"));
    }

    @Test
    void chartHasSeries() throws Exception {
        mockMvc.perform(get("/api/charts/progress"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.series").isArray());
    }

    @Test
    void trackCanBeCreatedAndDeleted() throws Exception {
        String body = objectMapper.writeValueAsString(
                new CreateTrackRequest(null, "QA", "Тестирование API", "#f59e0b")
        );

        String response = mockMvc.perform(post("/api/tracks")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.data.name").value("QA"))
                .andReturn()
                .getResponse()
                .getContentAsString();

        String id = objectMapper.readTree(response).at("/data/id").asText();

        mockMvc.perform(delete("/api/tracks/" + id))
                .andExpect(status().isNoContent());
    }
}
