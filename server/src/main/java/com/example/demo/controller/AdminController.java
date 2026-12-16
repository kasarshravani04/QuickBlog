package com.example.demo.controller;

import com.example.demo.entity.AdminUser;
import com.example.demo.entity.BlogPost;
import com.example.demo.entity.Comment;
import com.example.demo.repository.AdminUserRepository;
import com.example.demo.repository.BlogPostRepository;
import com.example.demo.repository.CommentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final AdminUserRepository adminUserRepository;
    private final BlogPostRepository blogPostRepository;
    private final CommentRepository commentRepository;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Map<String, String> payload) {
        String name = payload.get("name");
        String email = payload.get("email");
        String password = payload.get("password");

        if (adminUserRepository.findByEmail(email).isPresent()) {
            return ResponseEntity.ok(Map.of("success", false, "message", "Admin already exists"));
        }

        AdminUser user = new AdminUser();
        user.setName(name);
        user.setEmail(email);
        user.setPassword(password);
        adminUserRepository.save(user);

        String token = "qb_" + UUID.randomUUID();
        return ResponseEntity.ok(Map.of("success", true, "token", token, "message", "Registered successfully"));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        String password = payload.get("password");

        Optional<AdminUser> userOpt = adminUserRepository.findByEmail(email);
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(password)) {
            String token = "qb_" + UUID.randomUUID();
            return ResponseEntity.ok(Map.of("success", true, "token", token));
        }

        return ResponseEntity.ok(Map.of("success", false, "message", "Invalid credentials"));
    }

    @GetMapping("/blogs")
    public ResponseEntity<?> getAllBlogsAdmin() {
        List<BlogPost> blogs = blogPostRepository.findAllByOrderByCreatedAtDesc();
        return ResponseEntity.ok(Map.of("success", true, "blogs", blogs));
    }

    @GetMapping("/comments")
    public ResponseEntity<?> getAllCommentsAdmin() {
        List<Comment> comments = commentRepository.findAllByOrderByCreatedAtDesc();
        return ResponseEntity.ok(Map.of("success", true, "comments", comments));
    }

    @PostMapping("/approve-comment")
    public ResponseEntity<?> approveComment(@RequestBody Map<String, Object> payload) {
        Long id = Long.valueOf(payload.get("id").toString());
        Comment comment = commentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Comment not found"));
        comment.setApproved(true);
        commentRepository.save(comment);
        return ResponseEntity.ok(Map.of("success", true, "message", "Comment approved"));
    }

    @PostMapping("/delete-comment")
    public ResponseEntity<?> deleteComment(@RequestBody Map<String, Object> payload) {
        Long id = Long.valueOf(payload.get("id").toString());
        commentRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("success", true, "message", "Comment deleted"));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<?> getDashboardData() {
        List<BlogPost> allBlogs = blogPostRepository.findAllByOrderByCreatedAtDesc();
        long totalBlogs = allBlogs.size();
        long totalComments = commentRepository.count();
        long drafts = blogPostRepository.countByIsPublishedFalse();
        List<BlogPost> recentBlogs = allBlogs.stream().limit(5).toList();

        Map<String, Object> dashboardData = new HashMap<>();
        dashboardData.put("blogs", totalBlogs);
        dashboardData.put("comments", totalComments);
        dashboardData.put("drafts", drafts);
        dashboardData.put("recentBlogs", recentBlogs);

        return ResponseEntity.ok(Map.of("success", true, "dashboardData", dashboardData));
    }
}