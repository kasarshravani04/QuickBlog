package com.example.demo.service;

import com.example.demo.dto.ai.GeminiRequest;
import com.example.demo.dto.ai.GeminiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;

@Service
@RequiredArgsConstructor
public class AiService {

    private final RestClient restClient;

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    public String generateBlogContent(String prompt) {
        String engineeredPrompt = "Write a comprehensive, engaging blog article in clean HTML format " +
                "(use <h2>, <h3>, <p>, <ul>, <li>, <strong> tags only; do NOT include ```html markdown wrappers or <html>/<body> tags) " +
                "for the following topic/title: " + prompt;

        GeminiRequest request = new GeminiRequest(
                List.of(new GeminiRequest.Content(
                        List.of(new GeminiRequest.Part(engineeredPrompt))
                ))
        );

        GeminiResponse response = restClient.post()
                .uri(apiUrl + "?key=" + apiKey)
                .contentType(MediaType.APPLICATION_JSON)
                .body(request)
                .retrieve()
                .body(GeminiResponse.class);

        if (response != null && response.getCandidates() != null && !response.getCandidates().isEmpty()) {
            return response.getCandidates().get(0).getContent().getParts().get(0).getText();
        }
        throw new RuntimeException("No content generated from Gemini API");
    }
}