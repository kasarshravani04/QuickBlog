package com.example.demo.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import lombok.Data;

@Data
@JsonIgnoreProperties(ignoreUnknown = true)
public class BlogRequest {
    private String title;
    private String subTitle;
    private String description;
    private String category;
    private boolean isPublished;
}