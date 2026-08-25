package com.devtrainer.api.modules.company.service;

import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.company.dto.CompanyDto;
import com.devtrainer.api.modules.company.entity.Company;
import com.devtrainer.api.modules.company.repository.CompanyRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class CompanyService {

    private final CompanyRepository companyRepository;

    public CompanyService(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    public List<CompanyDto> findAll() {
        return companyRepository.findAll().stream().map(this::toDto).toList();
    }

    public CompanyDto findBySlug(String slug) {
        return toDto(findEntityBySlug(slug));
    }

    public Company findEntityBySlug(String slug) {
        return companyRepository.findBySlug(slug)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Company not found"));
    }

    public Company findEntityById(UUID id) {
        return companyRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Company not found"));
    }

    private CompanyDto toDto(Company company) {
        return new CompanyDto(
                company.getId(),
                company.getSlug(),
                company.getName(),
                company.getLogoSrc(),
                company.getDescription(),
                company.getInterviewNote()
        );
    }
}
