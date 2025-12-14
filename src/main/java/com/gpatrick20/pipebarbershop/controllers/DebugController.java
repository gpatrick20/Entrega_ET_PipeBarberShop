package com.gpatrick20.pipebarbershop.controllers;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/debug")
public class DebugController {

    private final BCryptPasswordEncoder passwordEncoder;

    public DebugController(BCryptPasswordEncoder passwordEncoder) {
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping("/auth")
    public ResponseEntity<Map<String, Object>> debugAuth() {
        try {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            Map<String, Object> response = new HashMap<>();
            
            if (auth == null) {
                response.put("status", "NO_AUTHENTICATION");
                response.put("message", "No hay autenticación en el SecurityContext");
            } else {
                response.put("status", "OK");
                response.put("authenticated", auth.isAuthenticated());
                String principalDisplay;
                try {
                    Object principal = auth.getPrincipal();
                    if (principal instanceof org.springframework.security.core.userdetails.UserDetails userDetails) {
                        principalDisplay = userDetails.getUsername();
                    } else {
                        principalDisplay = String.valueOf(principal);
                    }
                } catch (Exception ex) {
                    principalDisplay = "UNAVAILABLE (" + ex.getClass().getSimpleName() + ")";
                }
                response.put("principal", principalDisplay);
                response.put("authorities", auth.getAuthorities().toString());
                response.put("name", auth.getName());
            }
            
            System.out.println("DEBUG /auth - Response: " + response);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> error = new HashMap<>();
            error.put("status", "ERROR");
            error.put("message", e.getMessage());
            error.put("exception", e.getClass().getSimpleName());
            System.out.println("DEBUG /auth - Error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.ok(error);
        }
    }

    @PostMapping("/hash-password")
    public ResponseEntity<Map<String, String>> hashPassword(@RequestBody Map<String, String> request) {
        String password = request.get("password");
        String hashed = passwordEncoder.encode(password);
        
        Map<String, String> response = new HashMap<>();
        response.put("password", password);
        response.put("hash", hashed);
        
        System.out.println("Hash generado para: " + password);
        System.out.println("   Hash: " + hashed);
        
        return ResponseEntity.ok(response);
    }
}
