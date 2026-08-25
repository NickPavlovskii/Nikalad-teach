package com.devtrainer.api.modules.bookmark.controller;

import com.devtrainer.api.config.ApiPaths;
import com.devtrainer.api.common.security.CurrentUser;
import com.devtrainer.api.config.OpenApiConfig;
import com.devtrainer.api.modules.bookmark.dto.BookmarkDto;
import com.devtrainer.api.modules.bookmark.dto.CreateBookmarkRequest;
import com.devtrainer.api.modules.bookmark.service.BookmarkService;
import io.swagger.v3.oas.annotations.Hidden;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.enums.ParameterIn;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.ExampleObject;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestHeader;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.UUID;

@Hidden // TODO(auth): вернуть в Swagger после OAuth
@RestController
@RequestMapping(ApiPaths.V1 + "/bookmarks")
@Tag(name = "Bookmarks", description = "Личные закладки")
public class BookmarkController {

    private final BookmarkService bookmarkService;

    public BookmarkController(BookmarkService bookmarkService) {
        this.bookmarkService = bookmarkService;
    }

    @GetMapping
    @Operation(summary = "Мои закладки", description = "Нужен заголовок `X-User-Id`.")
    public List<BookmarkDto> list(
            @Parameter(name = "X-User-Id", in = ParameterIn.HEADER, required = true, example = OpenApiConfig.DEMO_USER_ID)
            @RequestHeader("X-User-Id") String userIdHeader
    ) {
        return bookmarkService.findByUser(CurrentUser.requireUserId(userIdHeader));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(
            summary = "Добавить закладку",
            description = "`itemType`: question | task | article | video"
    )
    @ApiResponse(responseCode = "201", description = "Создана")
    public BookmarkDto create(
            @Parameter(name = "X-User-Id", in = ParameterIn.HEADER, required = true, example = OpenApiConfig.DEMO_USER_ID)
            @RequestHeader("X-User-Id") String userIdHeader,
            @io.swagger.v3.oas.annotations.parameters.RequestBody(
                    required = true,
                    content = @Content(
                            schema = @Schema(implementation = CreateBookmarkRequest.class),
                            examples = @ExampleObject(value = """
                                    {
                                      "itemType": "question",
                                      "itemId": "e0000001-0001-4000-8000-000000000001"
                                    }
                                    """)
                    )
            )
            @Valid @RequestBody CreateBookmarkRequest request
    ) {
        return bookmarkService.create(CurrentUser.requireUserId(userIdHeader), request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Удалить закладку")
    @ApiResponse(responseCode = "204", description = "Удалена")
    public void delete(
            @Parameter(name = "X-User-Id", in = ParameterIn.HEADER, required = true, example = OpenApiConfig.DEMO_USER_ID)
            @RequestHeader("X-User-Id") String userIdHeader,
            @Parameter(description = "UUID закладки") @PathVariable UUID id
    ) {
        bookmarkService.delete(CurrentUser.requireUserId(userIdHeader), id);
    }
}
