package com.gpatrick20.pipebarbershop.controllers;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.security.JwtUtils;
import com.gpatrick20.pipebarbershop.services.AuthService;
import com.gpatrick20.pipebarbershop.dto.JwtResponse;
import com.gpatrick20.pipebarbershop.dto.LoginRequest;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;

import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;
import org.springframework.validation.annotation.Validated;
import jakarta.validation.Valid;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173")
@Validated
@Tag(name = "Autenticación", description = "Endpoints para registro y login de clientes")
public class AuthController {

    private final AuthService authService;
    private final AuthenticationManager authenticationManager;
    private final UserDetailsService userDetailsService;
    private final JwtUtils jwtUtils;

    public AuthController(
            AuthService authService,
            AuthenticationManager authenticationManager,
            UserDetailsService userDetailsService,
            JwtUtils jwtUtils
    ) {
        this.authService = authService;
        this.authenticationManager = authenticationManager;
        this.userDetailsService = userDetailsService;
        this.jwtUtils = jwtUtils;
    }

    @PostMapping("/register")
    @Operation(
            summary = "Registrar un nuevo cliente",
            description = "Crea un nuevo cliente en el sistema con los datos enviados",
            responses = {
                    @ApiResponse(responseCode = "200", description = "Cliente registrado", content = @Content(schema = @Schema(implementation = Cliente.class))),
                    @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
            }
    )
    public ResponseEntity<?> register(@Valid @RequestBody Cliente cliente) {
        validarFormatoContrasenna(cliente.getContrasenna());
        Cliente saved = authService.registrar(cliente);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/register-admin")
    @Operation(
            summary = "Registrar un administrador",
            description = "Crea un nuevo usuario con rol ADMIN. Este endpoint debería estar protegido o eliminarse en producción.",
            responses = {
                    @ApiResponse(responseCode = "200", description = "Admin registrado", content = @Content(schema = @Schema(implementation = Cliente.class))),
                    @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
            }
    )
    public ResponseEntity<?> registerAdmin(@Valid @RequestBody Cliente cliente) {
        validarFormatoContrasenna(cliente.getContrasenna());
        Cliente saved = authService.registrarAdmin(cliente);
        return ResponseEntity.ok(saved);
    }

    @PostMapping("/login")
    @Operation(
            summary = "Iniciar sesión",
            description = "Devuelve un JWT si las credenciales son correctas",
            responses = {
                    @ApiResponse(responseCode = "200", description = "Login exitoso", content = @Content(schema = @Schema(implementation = JwtResponse.class))),
                    @ApiResponse(responseCode = "401", description = "Credenciales inválidas", content = @Content)
            }
    )
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(), request.getPassword()
                )
        );

        UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
        
        Cliente cliente = (Cliente) userDetails;
        

        Map<String, Object> claims = new HashMap<>();
        claims.put("authorities", userDetails.getAuthorities().stream()
                .map(auth -> auth.getAuthority())
                .collect(java.util.stream.Collectors.toList()));

        String token = jwtUtils.generateToken(userDetails.getUsername(), claims);
        
        System.out.println("Nuevo token JWT generado para: " + cliente.getCorreo());
        System.out.println("Rol: " + cliente.getRol().name());
        System.out.println("Token: " + token.substring(0, Math.min(30, token.length())) + "...");

        return ResponseEntity.ok(new JwtResponse(token, cliente.getId(), cliente.getRol().name()));
    }

    private void validarFormatoContrasenna(String contrasenna) {
        if (contrasenna == null || contrasenna.length() < 8) {
            throw new IllegalArgumentException("La contraseña debe tener al menos 8 caracteres");
        }
        if (!contrasenna.matches(".*[A-Z].*")) {
            throw new IllegalArgumentException("La contraseña debe contener al menos una mayúscula");
        }
        if (!contrasenna.matches(".*[a-z].*")) {
            throw new IllegalArgumentException("La contraseña debe contener al menos una minúscula");
        }
        if (!contrasenna.matches(".*[0-9].*")) {
            throw new IllegalArgumentException("La contraseña debe contener al menos un número");
        }
    }
}
