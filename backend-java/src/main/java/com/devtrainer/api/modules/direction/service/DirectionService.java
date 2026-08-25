package com.devtrainer.api.modules.direction.service;

import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.direction.dto.DirectionDto;
import com.devtrainer.api.modules.direction.entity.Direction;
import com.devtrainer.api.modules.direction.repository.DirectionRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class DirectionService {

    private final DirectionRepository directionRepository;

    public DirectionService(DirectionRepository directionRepository) {
        this.directionRepository = directionRepository;
    }

    public List<DirectionDto> findAll() {
        return directionRepository.findAllByOrderBySortOrderAsc().stream()
                .map(this::toDto)
                .toList();
    }

    public DirectionDto findBySlug(String slug) {
        return toDto(findEntityBySlug(slug));
    }

    public Direction findEntityBySlug(String slug) {
        return directionRepository.findBySlug(slug)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Direction not found"));
    }

    public Direction findEntityById(UUID id) {
        return directionRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Direction not found"));
    }

    private DirectionDto toDto(Direction direction) {
        return new DirectionDto(
                direction.getId(),
                direction.getSlug(),
                direction.getTitle(),
                direction.getDescription(),
                direction.getColor(),
                direction.getSortOrder()
        );
    }
}
