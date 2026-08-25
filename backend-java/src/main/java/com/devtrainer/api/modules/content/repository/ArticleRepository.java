package com.devtrainer.api.modules.content.repository;

import com.devtrainer.api.modules.content.entity.Article;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface ArticleRepository extends JpaRepository<Article, UUID> {

    List<Article> findByPublishedAtIsNotNullOrderByPublishedAtDesc();

    Optional<Article> findBySlugAndPublishedAtIsNotNull(String slug);
}
