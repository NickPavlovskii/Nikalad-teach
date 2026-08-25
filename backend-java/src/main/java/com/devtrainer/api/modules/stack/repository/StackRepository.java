package com.devtrainer.api.modules.stack.repository;

import com.devtrainer.api.modules.stack.entity.Stack;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface StackRepository extends JpaRepository<Stack, UUID> {

    List<Stack> findByDirectionSlugOrderBySortOrderAsc(String directionSlug);

    Optional<Stack> findByDirectionSlugAndSlug(String directionSlug, String slug);
}
