package com.devtrainer.api.modules.question.repository;

import com.devtrainer.api.modules.question.entity.Question;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;

import java.util.UUID;

public interface QuestionRepository extends JpaRepository<Question, UUID>, JpaSpecificationExecutor<Question> {

    @Override
    @EntityGraph(attributePaths = {"direction", "stack"})
    Page<Question> findAll(Specification<Question> spec, Pageable pageable);
}
