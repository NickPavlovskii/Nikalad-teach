package com.devtrainer.api.dto;

import java.util.List;

public record ApiCatalog(String name, String backend, List<String> resources) {
}
