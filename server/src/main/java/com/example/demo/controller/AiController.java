package com.example.demo.controller;

import com.example.demo.service.AiService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/ai")
@RequiredArgsConstructor
public class AiController {

    private final AiService aiService;

    @PostMapping("/generate")
    public ResponseEntity<?> generateContent(@RequestBody Map<String, String> payload) {
        try {
            String prompt = payload.get("prompt");
            if (prompt == null || prompt.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Prompt is required"));
            }
            String content = aiService.generateBlogContent(prompt);
            return ResponseEntity.ok(Map.of("success", true, "content", content));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("success", false, "message", e.getMessage()));
        }
    }
}