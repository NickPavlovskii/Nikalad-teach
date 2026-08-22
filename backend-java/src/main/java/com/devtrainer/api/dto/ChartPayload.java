package com.devtrainer.api.dto;

import java.util.List;

public record ChartPayload(
        String title,
        List<String> categories,
        List<ChartSeries> series
) {
}
