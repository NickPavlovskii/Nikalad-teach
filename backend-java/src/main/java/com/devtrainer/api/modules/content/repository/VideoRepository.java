package com.devtrainer.api.modules.content.repository;

import com.devtrainer.api.modules.content.entity.Video;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface VideoRepository extends JpaRepository<Video, UUID> {

    List<Video> findByPublishedAtIsNotNullOrderByPublishedAtDesc();

    Optional<Video> findBySlugAndPublishedAtIsNotNull(String slug);
}
