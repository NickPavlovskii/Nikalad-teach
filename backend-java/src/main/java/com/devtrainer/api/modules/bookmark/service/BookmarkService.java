package com.devtrainer.api.modules.bookmark.service;

import com.devtrainer.api.common.domain.BookmarkItemType;
import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.bookmark.dto.BookmarkDto;
import com.devtrainer.api.modules.bookmark.dto.CreateBookmarkRequest;
import com.devtrainer.api.modules.bookmark.entity.Bookmark;
import com.devtrainer.api.modules.bookmark.repository.BookmarkRepository;
import com.devtrainer.api.modules.content.service.ContentService;
import com.devtrainer.api.modules.question.service.QuestionService;
import com.devtrainer.api.modules.task.service.TaskService;
import com.devtrainer.api.modules.user.entity.User;
import com.devtrainer.api.modules.user.service.UserService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.function.Predicate;

@Service
public class BookmarkService {

    private final BookmarkRepository bookmarkRepository;
    private final UserService userService;
    private final Map<BookmarkItemType, Predicate<UUID>> itemExistenceChecks;

    public BookmarkService(
            BookmarkRepository bookmarkRepository,
            UserService userService,
            QuestionService questionService,
            TaskService taskService,
            ContentService contentService
    ) {
        this.bookmarkRepository = bookmarkRepository;
        this.userService = userService;
        this.itemExistenceChecks = Map.of(
                BookmarkItemType.question, questionService::existsById,
                BookmarkItemType.task, taskService::existsById,
                BookmarkItemType.article, contentService::articleExists,
                BookmarkItemType.video, contentService::videoExists
        );
    }

    @Transactional(readOnly = true)
    public List<BookmarkDto> findByUser(UUID userId) {
        userService.requireExists(userId);
        return bookmarkRepository.findByUserIdOrderByCreatedAtDesc(userId).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public BookmarkDto create(UUID userId, CreateBookmarkRequest request) {
        User user = userService.getReference(userId);
        ensureItemExists(request.itemType(), request.itemId());
        Bookmark bookmark = Bookmark.create(user, request.itemType(), request.itemId());
        return toDto(bookmarkRepository.save(bookmark));
    }

    @Transactional
    public void delete(UUID userId, UUID bookmarkId) {
        Bookmark bookmark = bookmarkRepository.findByIdAndUserId(bookmarkId, userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Bookmark not found"));
        bookmarkRepository.delete(bookmark);
    }

    private void ensureItemExists(BookmarkItemType itemType, UUID itemId) {
        if (!itemExistenceChecks.get(itemType).test(itemId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Bookmark target not found");
        }
    }

    private BookmarkDto toDto(Bookmark bookmark) {
        return new BookmarkDto(
                bookmark.getId(),
                bookmark.getItemType(),
                bookmark.getItemId(),
                bookmark.getCreatedAt()
        );
    }
}
