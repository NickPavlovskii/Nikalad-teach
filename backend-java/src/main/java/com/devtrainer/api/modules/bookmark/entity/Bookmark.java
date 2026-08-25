package com.devtrainer.api.modules.bookmark.entity;

import com.devtrainer.api.common.domain.BookmarkItemType;
import com.devtrainer.api.modules.user.entity.User;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "bookmarks")
public class Bookmark {

    @Id
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @JdbcTypeCode(SqlTypes.NAMED_ENUM)
    @Column(name = "item_type", nullable = false, columnDefinition = "bookmark_item_type")
    private BookmarkItemType itemType;

    @Column(name = "item_id", nullable = false)
    private UUID itemId;

    @Column(name = "created_at", nullable = false)
    private Instant createdAt;

    protected Bookmark() {
    }

    public static Bookmark create(User user, BookmarkItemType itemType, UUID itemId) {
        Bookmark bookmark = new Bookmark();
        bookmark.id = UUID.randomUUID();
        bookmark.user = user;
        bookmark.itemType = itemType;
        bookmark.itemId = itemId;
        bookmark.createdAt = Instant.now();
        return bookmark;
    }

    public UUID getId() {
        return id;
    }

    public User getUser() {
        return user;
    }

    public BookmarkItemType getItemType() {
        return itemType;
    }

    public UUID getItemId() {
        return itemId;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
