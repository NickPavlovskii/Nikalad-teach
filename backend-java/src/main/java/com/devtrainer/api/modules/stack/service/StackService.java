package com.devtrainer.api.modules.stack.service;

import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.stack.dto.StackDto;
import com.devtrainer.api.modules.stack.entity.Stack;
import com.devtrainer.api.modules.stack.repository.StackRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class StackService {

    private final StackRepository stackRepository;

    public StackService(StackRepository stackRepository) {
        this.stackRepository = stackRepository;
    }

    public List<StackDto> findByDirectionSlug(String directionSlug) {
        return stackRepository.findByDirectionSlugOrderBySortOrderAsc(directionSlug).stream()
                .map(this::toDto)
                .toList();
    }

    public StackDto findByDirectionAndStackSlug(String directionSlug, String stackSlug) {
        return toDto(findEntityByDirectionAndStackSlug(directionSlug, stackSlug));
    }

    public Stack findEntityByDirectionAndStackSlug(String directionSlug, String stackSlug) {
        return stackRepository.findByDirectionSlugAndSlug(directionSlug, stackSlug)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Stack not found"));
    }

    public Stack findEntityById(UUID id) {
        return stackRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Stack not found"));
    }

    private StackDto toDto(Stack stack) {
        return new StackDto(
                stack.getId(),
                stack.getSlug(),
                stack.getTitle(),
                stack.getLogoSrc(),
                stack.getDirection().getSlug(),
                stack.getSortOrder()
        );
    }
}
