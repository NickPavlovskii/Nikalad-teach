package com.devtrainer.api.dto;

import java.util.List;

public record DataListResponse<T>(List<T> data) {
}
