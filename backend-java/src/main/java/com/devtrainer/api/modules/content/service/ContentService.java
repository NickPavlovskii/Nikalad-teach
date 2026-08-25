package com.devtrainer.api.modules.content.service;

import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.content.dto.ArticleDetailDto;
import com.devtrainer.api.modules.content.dto.ArticleSummaryDto;
import com.devtrainer.api.modules.content.dto.VideoDetailDto;
import com.devtrainer.api.modules.content.dto.VideoSummaryDto;
import com.devtrainer.api.modules.content.entity.Article;
import com.devtrainer.api.modules.content.entity.Video;
import com.devtrainer.api.modules.content.repository.ArticleRepository;
import com.devtrainer.api.modules.content.repository.VideoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class ContentService {

    private final ArticleRepository articleRepository;
    private final VideoRepository videoRepository;

    public ContentService(ArticleRepository articleRepository, VideoRepository videoRepository) {
        this.articleRepository = articleRepository;
        this.videoRepository = videoRepository;
    }

    public List<ArticleSummaryDto> findPublishedArticles() {
        return articleRepository.findByPublishedAtIsNotNullOrderByPublishedAtDesc().stream()
                .map(this::toArticleSummary)
                .toList();
    }

    public ArticleDetailDto findArticleBySlug(String slug) {
        Article article = articleRepository.findBySlugAndPublishedAtIsNotNull(slug)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Article not found"));
        return toArticleDetail(article);
    }

    public List<VideoSummaryDto> findPublishedVideos() {
        return videoRepository.findByPublishedAtIsNotNullOrderByPublishedAtDesc().stream()
                .map(this::toVideoSummary)
                .toList();
    }

    public VideoDetailDto findVideoBySlug(String slug) {
        Video video = videoRepository.findBySlugAndPublishedAtIsNotNull(slug)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Video not found"));
        return toVideoDetail(video);
    }

    public boolean articleExists(UUID id) {
        return articleRepository.existsById(id);
    }

    public boolean videoExists(UUID id) {
        return videoRepository.existsById(id);
    }

    private ArticleSummaryDto toArticleSummary(Article article) {
        return new ArticleSummaryDto(
                article.getId(),
                article.getSlug(),
                article.getTitle(),
                article.getExcerpt(),
                article.getCoverSrc(),
                article.getDirection() != null ? article.getDirection().getSlug() : null,
                article.getPublishedAt()
        );
    }

    private ArticleDetailDto toArticleDetail(Article article) {
        return new ArticleDetailDto(
                article.getId(),
                article.getSlug(),
                article.getTitle(),
                article.getExcerpt(),
                article.getCoverSrc(),
                article.getBodyMarkdown(),
                article.getDirection() != null ? article.getDirection().getSlug() : null,
                article.getPublishedAt()
        );
    }

    private VideoSummaryDto toVideoSummary(Video video) {
        return new VideoSummaryDto(
                video.getId(),
                video.getSlug(),
                video.getTitle(),
                video.getExcerpt(),
                video.getCoverSrc(),
                video.getDurationSec(),
                video.getDirection() != null ? video.getDirection().getSlug() : null,
                video.getPublishedAt()
        );
    }

    private VideoDetailDto toVideoDetail(Video video) {
        return new VideoDetailDto(
                video.getId(),
                video.getSlug(),
                video.getTitle(),
                video.getExcerpt(),
                video.getCoverSrc(),
                video.getVideoUrl(),
                video.getDurationSec(),
                video.getDirection() != null ? video.getDirection().getSlug() : null,
                video.getPublishedAt()
        );
    }
}
