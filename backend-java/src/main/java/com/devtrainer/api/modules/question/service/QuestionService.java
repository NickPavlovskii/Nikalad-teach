package com.devtrainer.api.modules.question.service;

import com.devtrainer.api.common.dto.PageResponse;
import com.devtrainer.api.common.exception.ApiException;
import com.devtrainer.api.modules.company.entity.Company;
import com.devtrainer.api.modules.question.dto.QuestionDetailDto;
import com.devtrainer.api.modules.question.dto.QuestionFilterRequest;
import com.devtrainer.api.modules.question.dto.QuestionSummaryDto;
import com.devtrainer.api.modules.question.entity.Question;
import com.devtrainer.api.modules.question.entity.Tag;
import com.devtrainer.api.modules.question.repository.QuestionRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

@Service
@Transactional(readOnly = true)
public class QuestionService {

    private final QuestionRepository questionRepository;

    public QuestionService(QuestionRepository questionRepository) {
        this.questionRepository = questionRepository;
    }

    public PageResponse<QuestionSummaryDto> findPage(QuestionFilterRequest filter) {
        Specification<Question> spec = QuestionFilterSpecs.from(filter);
        Page<Question> page = questionRepository.findAll(
                spec,
                PageRequest.of(filter.page(), filter.size())
        );
        return new PageResponse<>(
                page.getContent().stream().map(this::toSummaryDto).toList(),
                page.getNumber(),
                page.getSize(),
                page.getTotalElements(),
                page.getTotalPages()
        );
    }

    public QuestionDetailDto findById(UUID id) {
        Question question = questionRepository.findById(id)
                .filter(Question::isPublished)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Question not found"));
        return toDetailDto(question);
    }

    public Question findEntityById(UUID id) {
        return questionRepository.findById(id)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Question not found"));
    }

    public boolean existsById(UUID id) {
        return questionRepository.existsById(id);
    }

    private QuestionSummaryDto toSummaryDto(Question question) {
        return new QuestionSummaryDto(
                question.getId(),
                question.getText(),
                question.getAnswerShort(),
                question.getDirection().getSlug(),
                question.getStack().getSlug(),
                question.getDifficulty(),
                question.getType(),
                question.getCompanies().stream().map(Company::getSlug).sorted().toList(),
                question.getTags().stream().map(Tag::getName).sorted().toList()
        );
    }

    private QuestionDetailDto toDetailDto(Question question) {
        return new QuestionDetailDto(
                question.getId(),
                question.getText(),
                question.getAnswerShort(),
                question.getAnswerFull(),
                question.getDirection().getSlug(),
                question.getStack().getSlug(),
                question.getDifficulty(),
                question.getType(),
                question.getCompanies().stream().map(Company::getSlug).sorted().toList(),
                question.getTags().stream().map(Tag::getName).sorted().toList()
        );
    }
}
