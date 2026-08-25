package com.devtrainer.api.modules.analytics.listener;

import com.devtrainer.api.modules.analytics.service.AnalyticsService;
import com.devtrainer.api.modules.attempt.event.AttemptSubmittedEvent;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Component;
import org.springframework.transaction.event.TransactionPhase;
import org.springframework.transaction.event.TransactionalEventListener;

@Component
public class AttemptSubmittedEventListener {

    @Async
    @CacheEvict(cacheNames = AnalyticsService.USER_STATS_CACHE, key = "#event.userId()")
    @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
    void onAttemptSubmitted(AttemptSubmittedEvent event) {
       
    }
}
