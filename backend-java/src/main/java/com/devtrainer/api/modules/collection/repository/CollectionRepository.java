package com.devtrainer.api.modules.collection.repository;

import com.devtrainer.api.modules.collection.entity.Collection;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface CollectionRepository extends JpaRepository<Collection, UUID> {

    Optional<Collection> findBySlug(String slug);
}
