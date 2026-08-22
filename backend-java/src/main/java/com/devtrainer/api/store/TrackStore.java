package com.devtrainer.api.store;

import com.devtrainer.api.dto.CreateTrackRequest;
import com.devtrainer.api.dto.TrackResponse;
import com.devtrainer.api.dto.UpdateTrackRequest;
import org.springframework.stereotype.Component;

import java.text.Normalizer;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class TrackStore {

    private final ConcurrentHashMap<String, TrackResponse> tracks = new ConcurrentHashMap<>();

    public TrackStore() {
        save(new TrackResponse("frontend", "Frontend", "React, TypeScript, FSD", "#a78bfa"));
        save(new TrackResponse("backend", "Backend", "REST API на Laravel и Spring", "#34d399"));
        save(new TrackResponse("sa", "System Analysis", "Требования, интеграции, API", "#38bdf8"));
    }

    public List<TrackResponse> all() {
        return new ArrayList<>(tracks.values());
    }

    public Optional<TrackResponse> find(String id) {
        return Optional.ofNullable(tracks.get(id));
    }

    public TrackResponse create(CreateTrackRequest request) {
        String id = request.id() == null || request.id().isBlank()
                ? slug(request.name())
                : request.id();
        String accent = request.accent() == null || request.accent().isBlank()
                ? "#8b5cf6"
                : request.accent();
        TrackResponse track = new TrackResponse(id, request.name(), request.description(), accent);
        save(track);
        return track;
    }

    public Optional<TrackResponse> update(String id, UpdateTrackRequest request) {
        TrackResponse current = tracks.get(id);
        if (current == null) {
            return Optional.empty();
        }

        TrackResponse updated = new TrackResponse(
                id,
                request.name() != null ? request.name() : current.name(),
                request.description() != null ? request.description() : current.description(),
                request.accent() != null ? request.accent() : current.accent()
        );
        save(updated);
        return Optional.of(updated);
    }

    public boolean delete(String id) {
        return tracks.remove(id) != null;
    }

    private void save(TrackResponse track) {
        tracks.put(track.id(), track);
    }

    private String slug(String value) {
        String normalized = Normalizer.normalize(value, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase(Locale.ROOT)
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("(^-|-$)", "");
        return normalized.isBlank() ? "track" : normalized;
    }
}
