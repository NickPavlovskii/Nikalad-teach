package com.devtrainer.api.controller;

import com.devtrainer.api.dto.ApiCatalog;
import com.devtrainer.api.dto.ChartPayload;
import com.devtrainer.api.dto.ChartSeries;
import com.devtrainer.api.dto.CreateTrackRequest;
import com.devtrainer.api.dto.DataListResponse;
import com.devtrainer.api.dto.DataResponse;
import com.devtrainer.api.dto.HealthResponse;
import com.devtrainer.api.dto.TrackResponse;
import com.devtrainer.api.dto.UpdateTrackRequest;
import com.devtrainer.api.store.TrackStore;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ApiController {

    private final TrackStore trackStore;

    public ApiController(TrackStore trackStore) {
        this.trackStore = trackStore;
    }

    @GetMapping
    public ApiCatalog catalog() {
        return new ApiCatalog(
                "Dev Trainer",
                "java-spring",
                List.of(
                        "GET /api/health",
                        "GET /api/charts/progress",
                        "GET /api/tracks",
                        "GET /api/tracks/{id}",
                        "POST /api/tracks",
                        "PUT /api/tracks/{id}",
                        "DELETE /api/tracks/{id}"
                )
        );
    }

    @GetMapping("/health")
    public HealthResponse health() {
        return new HealthResponse("ok", "Dev Trainer", "java-spring");
    }

    @GetMapping("/charts/progress")
    public ChartPayload progressChart() {
        return new ChartPayload(
                "Прогресс за неделю",
                List.of("Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"),
                List.of(
                        new ChartSeries("Пройдено", List.of(2, 5, 3, 8, 6, 4, 7)),
                        new ChartSeries("Повторить", List.of(1, 0, 2, 1, 3, 1, 0))
                )
        );
    }

    @GetMapping("/tracks")
    public DataListResponse<TrackResponse> tracks() {
        return new DataListResponse<>(trackStore.all());
    }

    @GetMapping("/tracks/{id}")
    public DataResponse<TrackResponse> track(@PathVariable String id) {
        return new DataResponse<>(trackStore.find(id).orElseThrow(this::notFound));
    }

    @PostMapping("/tracks")
    @ResponseStatus(HttpStatus.CREATED)
    public DataResponse<TrackResponse> create(@Valid @RequestBody CreateTrackRequest request) {
        return new DataResponse<>(trackStore.create(request));
    }

    @PutMapping("/tracks/{id}")
    public DataResponse<TrackResponse> update(
            @PathVariable String id,
            @Valid @RequestBody UpdateTrackRequest request
    ) {
        return new DataResponse<>(trackStore.update(id, request).orElseThrow(this::notFound));
    }

    @DeleteMapping("/tracks/{id}")
    public ResponseEntity<Void> delete(@PathVariable String id) {
        if (!trackStore.delete(id)) {
            throw notFound();
        }
        return ResponseEntity.noContent().build();
    }

    private ResponseStatusException notFound() {
        return new ResponseStatusException(HttpStatus.NOT_FOUND, "Track not found");
    }
}
