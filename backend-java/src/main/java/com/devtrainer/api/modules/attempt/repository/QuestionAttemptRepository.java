package com.devtrainer.api.modules.attempt.repository;

import com.devtrainer.api.modules.attempt.dto.DirectionAttemptStatsDto;
import com.devtrainer.api.modules.attempt.entity.QuestionAttempt;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.UUID;

public interface QuestionAttemptRepository extends JpaRepository<QuestionAttempt, UUID> {

    @Query(value = """
            SELECT d.slug AS directionSlug,
                   d.title AS directionTitle,
                   COUNT(qa.id) AS totalAttempts,
                   COALESCE(SUM(CASE WHEN qa.result = 'correct' THEN 1 ELSE 0 END), 0) AS correctAttempts
            FROM question_attempts qa
            JOIN questions q ON q.id = qa.question_id
            JOIN directions d ON d.id = q.direction_id
            WHERE qa.user_id = :userId
            GROUP BY d.slug, d.title
            ORDER BY d.title
            """, nativeQuery = true)
    List<DirectionAttemptStatsView> statsByDirection(@Param("userId") UUID userId);

    @Query("""
            SELECT qa FROM QuestionAttempt qa
            WHERE qa.user.id = :userId AND qa.id IN (
                SELECT MAX(qa2.id) FROM QuestionAttempt qa2
                WHERE qa2.user.id = :userId GROUP BY qa2.question.id
            )
            """)
    List<QuestionAttempt> findLatestAttemptsPerQuestion(@Param("userId") UUID userId);

    interface DirectionAttemptStatsView {
        String getDirectionSlug();

        String getDirectionTitle();

        long getTotalAttempts();

        long getCorrectAttempts();
    }
}
