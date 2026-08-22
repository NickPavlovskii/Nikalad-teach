package com.devtrainer.api.dto;

import java.util.List;

public record ChartSeries(String name, List<Integer> data) {
}
