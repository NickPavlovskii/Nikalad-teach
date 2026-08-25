package com.devtrainer.api.modules.analytics.service;

import com.devtrainer.api.modules.analytics.dto.UserStatsDto;
import com.devtrainer.api.modules.attempt.service.AttemptReadService;
import com.devtrainer.api.modules.user.service.UserService;
import org.springframework.cache.annotation.Cacheable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class AnalyticsService {

    public static final String USER_STATS_CACHE = "userStats";

    private final AttemptReadService attemptReadService;
    private final UserService userService;

    public AnalyticsService(AttemptReadService attemptReadService, UserService userService) {
        this.attemptReadService = attemptReadService;
        this.userService = userService;
    }

    @Cacheable(cacheNames = USER_STATS_CACHE, key = "#userId")
    public UserStatsDto getMyStats(UUID userId) {
        userService.requireExists(userId);
        var byDirection = attemptReadService.questionStatsByDirection(userId);
        long total = byDirection.stream().mapToLong(stats -> stats.totalAttempts()).sum();
        return new UserStatsDto(byDirection, total);
    }
}
