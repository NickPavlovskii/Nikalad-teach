package com.devtrainer.api.dto;

public record HealthResponse(String status, String service, String backend) {
}
