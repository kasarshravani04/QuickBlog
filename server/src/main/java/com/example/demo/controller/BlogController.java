package com.example.demo.controller;

import com.example.demo.dto.BlogRequest;
import com.example.demo.entity.BlogPost;
import com.example.demo.entity.Comment;
import com.example.demo.repository.BlogPostRepository;
import com.example.demo.repository.CommentRepository;
import com.example.demo.service.AiService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/blog")
@RequiredArgsConstructor
public class BlogController {

    private final BlogPostRepository blogPostRepository;
    private final CommentRepository commentRepository;
    private final AiService aiService;
    private final ObjectMapper objectMapper;

    @Value("${file.upload-dir:uploads}")
    private String uploadDir;

    @Value("${app.base-url:http://localhost:8080}")
    private String baseUrl;

    @GetMapping("/all")
    public ResponseEntity<?> getAllPublishedBlogs() {
        List<BlogPost> blogs = blogPostRepository.findByIsPublishedTrueOrderByCreatedAtDesc();
        return ResponseEntity.ok(Map.of("success", true, "blogs", blogs));
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> getBlogById(@PathVariable Long id) {
        return blogPostRepository.findById(id)
                .map(blog -> ResponseEntity.ok(Map.of("success", true, "blog", blog)))
                .orElse(ResponseEntity.ok(Map.of("success", false, "message", "Blog not found")));
    }

    @PostMapping("/add")
    public ResponseEntity<?> addBlog(
            @RequestPart("blog") String blogJson,
            @RequestPart("image") MultipartFile imageFile) {
        try {
            BlogRequest req = objectMapper.readValue(blogJson, BlogRequest.class);

            Path uploadPath = Paths.get(uploadDir);
            if (!Files.exists(uploadPath)) {
                Files.createDirectories(uploadPath);
            }

            String filename = UUID.randomUUID() + "_" + imageFile.getOriginalFilename();
            Path filePath = uploadPath.resolve(filename);
            Files.copy(imageFile.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

            String imageUrl = baseUrl + "/uploads/" + filename;
            BlogPost post = new BlogPost();
            post.setTitle(req.getTitle());
            post.setSubTitle(req.getSubTitle());
            post.setDescription(req.getDescription());
            post.setCategory(req.getCategory());
            post.setPublished(req.isPublished()); // Lombok generates isPublished() for boolean published
            post.setImage(imageUrl);

            blogPostRepository.save(post);
            return ResponseEntity.ok(Map.of("success", true, "message", "Blog added successfully"));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("success", false, "message", e.getMessage()));
        }
    }

    @PostMapping("/delete")
    @Transactional
    public ResponseEntity<?> deleteBlog(@RequestBody Map<String, Object> payload) {
        Long id = Long.valueOf(payload.get("id").toString());
        commentRepository.deleteByBlogId(id);
        blogPostRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "Blog deleted successfully"));
    }

    @PostMapping("/toggle-publish")
    public ResponseEntity<?> togglePublish(@RequestBody Map<String, Object> payload) {
        Long id = Long.valueOf(payload.get("id").toString());
        BlogPost post = blogPostRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Blog not found"));
        post.setPublished(!post.isPublished());
        blogPostRepository.save(post);
        return ResponseEntity.ok(Map.of("success", true, "message", "Blog status updated"));
    }

    @PostMapping("/add-comment")
    public ResponseEntity<?> addComment(@RequestBody Map<String, Object> payload) {
        Long blogId = Long.valueOf(payload.get("blog").toString());
        String name = payload.get("name").toString();
        String content = payload.get("content").toString();

        BlogPost blog = blogPostRepository.findById(blogId)
                .orElseThrow(() -> new RuntimeException("Blog not found"));

        Comment comment = new Comment();
        comment.setBlog(blog);
        comment.setName(name);
        comment.setContent(content);
        comment.setApproved(false);
        commentRepository.save(comment);

        return ResponseEntity.ok(Map.of("success", true, "message", "Comment added for review"));
    }

    @PostMapping("/comments")
    public ResponseEntity<?> getBlogComments(@RequestBody Map<String, Object> payload) {
        Long blogId = Long.valueOf(payload.get("blogId").toString());
        List<Comment> comments = commentRepository.findByBlogIdAndIsApprovedTrueOrderByCreatedAtDesc(blogId);
        return ResponseEntity.ok(Map.of("success", true, "comments", comments));
    }

    @PostMapping("/generate")
    public ResponseEntity<?> generateAiBlog(@RequestBody Map<String, String> payload) {
        try {
            String content = aiService.generateBlogContent(payload.get("prompt"));
            return ResponseEntity.ok(Map.of("success", true, "content", content));
        } catch (Exception e) {
            return ResponseEntity.ok(Map.of("success", false, "message", e.getMessage()));
        }
    }
}