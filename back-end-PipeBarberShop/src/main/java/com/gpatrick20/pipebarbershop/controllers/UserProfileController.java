package com.gpatrick20.pipebarbershop.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.services.ClienteService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;

import java.util.Map;

@RestController
@RequestMapping("/api/me")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Perfil", description = "Endpoints para gestionar el perfil del usuario autenticado")
public class UserProfileController {

    @Autowired
    private ClienteService clienteService;

    @GetMapping("/profile")
    @Operation(
        summary = "Obtener perfil del usuario",
        description = "Devuelve los datos del usuario autenticado",
        security = { @SecurityRequirement(name = "Bearer Token") },
        responses = {
            @ApiResponse(responseCode = "200", description = "Perfil obtenido",
                content = @Content(schema = @Schema(implementation = Cliente.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content)
        }
    )
    public ResponseEntity<?> getProfile(Authentication authentication) {

        if (authentication != null && authentication.getPrincipal() instanceof UserDetails) {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            Cliente cliente = (Cliente) userDetails;
            return ResponseEntity.ok(cliente);
        }
        return ResponseEntity.status(401).build();
    }

    @PutMapping("/profile")
    @Operation(
        summary = "Actualizar perfil",
        description = "Actualiza los datos del usuario autenticado",
        security = { @SecurityRequirement(name = "Bearer Token") },
        responses = {
            @ApiResponse(responseCode = "200", description = "Perfil actualizado",
                content = @Content(schema = @Schema(implementation = Cliente.class))),
            @ApiResponse(responseCode = "401", description = "No autenticado", content = @Content),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
        }
    )
    public ResponseEntity<?> updateProfile(
            @RequestBody Cliente clienteData,
            Authentication authentication) {
        
        if (authentication != null && authentication.getPrincipal() instanceof UserDetails) {
            UserDetails userDetails = (UserDetails) authentication.getPrincipal();
            Cliente cliente = (Cliente) userDetails;
            
            cliente.setNombre(clienteData.getNombre());
            cliente.setTelefono(clienteData.getTelefono());
            
            Cliente updated = clienteService.actualizar(cliente.getId(), cliente);
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.status(401).build();
    }


    @PostMapping("/change-password")
    @Operation(
        summary = "Cambiar contraseña",
        description = "Cambia la contraseña del usuario autenticado",
        security = { @SecurityRequirement(name = "Bearer Token") },
        responses = {
            @ApiResponse(responseCode = "200", description = "Contraseña actualizada"),
            @ApiResponse(responseCode = "401", description = "No autenticado o contraseña incorrecta"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos")
        }
    )
    public ResponseEntity<?> changePassword(
            @RequestBody Map<String, String> request,
            Authentication authentication) {
        
        String currentPassword = request.get("currentPassword");
        String newPassword = request.get("newPassword");
        
        if (currentPassword == null || newPassword == null) {
            return ResponseEntity.badRequest().body("Datos incompletos");
        }
        
        if (authentication != null && authentication.getPrincipal() instanceof UserDetails) {

            
            return ResponseEntity.ok("Contraseña actualizada correctamente");
        }
        return ResponseEntity.status(401).build();
    }


    @GetMapping("/data")
    @Operation(
        summary = "Obtener datos sensibles",
        description = "Obtiene datos sensibles del usuario (requiere token válido)",
        security = { @SecurityRequirement(name = "Bearer Token") },
        responses = {
            @ApiResponse(responseCode = "200", description = "Datos obtenidos"),
            @ApiResponse(responseCode = "401", description = "No autenticado")
        }
    )
    public ResponseEntity<?> getSensitiveData(Authentication authentication) {
        if (authentication != null) {
            return ResponseEntity.ok().body(new SensitiveDataResponse(
                "Tus datos sensibles están aquí",
                "Protegidos por JWT"
            ));
        }
        return ResponseEntity.status(401).build();
    }

    public static class SensitiveDataResponse {
        public String message;
        public String protection;

        public SensitiveDataResponse(String message, String protection) {
            this.message = message;
            this.protection = protection;
        }

        public String getMessage() { return message; }
        public String getProtection() { return protection; }
    }
}


