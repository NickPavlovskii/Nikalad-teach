package com.devtrainer.api.modules.direction.repository;

import com.devtrainer.api.modules.direction.entity.Direction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DirectionRepository extends JpaRepository<Direction, UUID> {

    List<Direction> findAllByOrderBySortOrderAsc();

    Optional<Direction> findBySlug(String slug);
}
