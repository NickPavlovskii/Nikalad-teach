package com.devtrainer.api.modules.content.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.modules.content.dto.ArticleDetailDto;
import com.devtrainer.api.modules.content.dto.ArticleSummaryDto;
import com.devtrainer.api.modules.content.dto.VideoDetailDto;
import com.devtrainer.api.modules.content.dto.VideoSummaryDto;
import com.devtrainer.api.modules.content.service.ContentService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping(ApiPaths.V1 + "/knowledge")
@Tag(name = "Knowledge", description = "База знаний: статьи и видео")
public class ContentController {

    private final ContentService contentService;

    public ContentController(ContentService contentService) {
        this.contentService = contentService;
    }

    @GetMapping("/articles")
    @Operation(summary = "Список статей", description = "Только с `publishedAt != null`, новые сверху.")
    public List<ArticleSummaryDto> articles() {
        return contentService.findPublishedArticles();
    }

    @GetMapping("/articles/{slug}")
    @Operation(summary = "Статья по slug", description = "Пример: `event-loop-explained`")
    @ApiResponse(responseCode = "404", description = "Статья не найдена")
    public ArticleDetailDto article(
            @Parameter(example = "event-loop-explained") @PathVariable String slug
    ) {
        return contentService.findArticleBySlug(slug);
    }

    @GetMapping("/videos")
    @Operation(summary = "Список видео")
    public List<VideoSummaryDto> videos() {
        return contentService.findPublishedVideos();
    }

    @GetMapping("/videos/{slug}")
    @Operation(summary = "Видео по slug", description = "Пример: `react-hooks-deep-dive`")
    @ApiResponse(responseCode = "404", description = "Видео не найдено")
    public VideoDetailDto video(
            @Parameter(example = "react-hooks-deep-dive") @PathVariable String slug
    ) {
        return contentService.findVideoBySlug(slug);
    }
}
