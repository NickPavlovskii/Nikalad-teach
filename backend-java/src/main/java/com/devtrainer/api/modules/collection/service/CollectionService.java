package com.devtrainer.api.modules.collection.service;

import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.collection.dto.CollectionDetailDto;
import com.devtrainer.api.modules.collection.dto.CollectionItemDto;
import com.devtrainer.api.modules.collection.dto.CollectionSummaryDto;
import com.devtrainer.api.modules.collection.entity.Collection;
import com.devtrainer.api.modules.collection.repository.CollectionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class CollectionService {

    private final CollectionRepository collectionRepository;

    public CollectionService(CollectionRepository collectionRepository) {
        this.collectionRepository = collectionRepository;
    }

    public List<CollectionSummaryDto> findAll() {
        return collectionRepository.findAll().stream().map(this::toSummary).toList();
    }

    public CollectionDetailDto findBySlug(String slug) {
        Collection collection = collectionRepository.findBySlug(slug)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Collection not found"));
        return toDetail(collection);
    }

    private CollectionSummaryDto toSummary(Collection collection) {
        return new CollectionSummaryDto(
                collection.getId(),
                collection.getSlug(),
                collection.getTitle(),
                collection.getDescription()
        );
    }

    private CollectionDetailDto toDetail(Collection collection) {
        return new CollectionDetailDto(
                collection.getId(),
                collection.getSlug(),
                collection.getTitle(),
                collection.getDescription(),
                List.of()
        );
    }
}
