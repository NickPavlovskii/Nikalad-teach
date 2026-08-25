package com.devtrainer.api.modules.collection.entity;

import com.devtrainer.api.common.domain.CollectionItemType;
import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.io.Serializable;
import java.util.UUID;

@Entity
@Table(name = "collection_items")
public class CollectionItem {

    @EmbeddedId
    private CollectionItemId id;

    @MapsId("collectionId")
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "collection_id", nullable = false)
    private Collection collection;

    @Column(name = "sort_order", nullable = false)
    private int sortOrder;

    protected CollectionItem() {
    }

    public CollectionItemId getId() {
        return id;
    }

    public Collection getCollection() {
        return collection;
    }

    public int getSortOrder() {
        return sortOrder;
    }

    @Embeddable
    public static class CollectionItemId implements Serializable {

        @Column(name = "collection_id")
        private UUID collectionId;

        @JdbcTypeCode(SqlTypes.NAMED_ENUM)
        @Column(name = "item_type", columnDefinition = "collection_item_type")
        private CollectionItemType itemType;

        @Column(name = "item_id")
        private UUID itemId;

        protected CollectionItemId() {
        }

        public UUID getCollectionId() {
            return collectionId;
        }

        public CollectionItemType getItemType() {
            return itemType;
        }

        public UUID getItemId() {
            return itemId;
        }
    }
}
