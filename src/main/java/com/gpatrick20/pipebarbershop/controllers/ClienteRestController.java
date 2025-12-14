package com.gpatrick20.pipebarbershop.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.entities.Rol;
import com.gpatrick20.pipebarbershop.services.ClienteService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;

@RestController
@RequestMapping("/api/clientes")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Clientes", description = "Operaciones CRUD sobre clientes")
public class ClienteRestController {

    @Autowired
    private ClienteService clienteService;

    @Autowired
    private BCryptPasswordEncoder passwordEncoder;

    @PostMapping
    @Operation(
        summary = "Crear cliente",
        description = "Crea un nuevo cliente en el sistema",
        responses = {
            @ApiResponse(responseCode = "200", description = "Cliente creado correctamente",
                content = @Content(schema = @Schema(implementation = Cliente.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
        }
    )
    public Cliente crear(@RequestBody Cliente cliente){
        return clienteService.crear(cliente);
    }

    @GetMapping("/{id}")
    @Operation(
        summary = "Obtener cliente por ID",
        description = "Devuelve un cliente específico según su ID",
        responses = {
            @ApiResponse(responseCode = "200", description = "Cliente encontrado",
                content = @Content(schema = @Schema(implementation = Cliente.class))),
            @ApiResponse(responseCode = "404", description = "Cliente no encontrado", content = @Content)
        }
    )
    public Cliente obtenerCliente(@PathVariable Long id){
        return clienteService.obtenerCliente(id);
    }
    
    @GetMapping
    @Operation(
        summary = "Listar clientes",
        description = "Devuelve una lista con todos los clientes registrados",
        responses = {
            @ApiResponse(responseCode = "200", description = "Lista de clientes obtenida",
                content = @Content(schema = @Schema(implementation = Cliente.class)))
        }
    )
    public List<Cliente> listarClientes(){
        return clienteService.listarClientes();
    }

    @PutMapping("/{id}")
    @Operation(
        summary = "Actualizar cliente",
        description = "Actualiza los datos de un cliente existente",
        responses = {
            @ApiResponse(responseCode = "200", description = "Cliente actualizado correctamente",
                content = @Content(schema = @Schema(implementation = Cliente.class))),
            @ApiResponse(responseCode = "404", description = "Cliente no encontrado", content = @Content)
        }
    )
    public Cliente actualizar(@PathVariable Long id, @RequestBody Map<String, Object> request) {
        Cliente cliente = new Cliente();
        
        if (request.containsKey("nombre")) {
            cliente.setNombre((String) request.get("nombre"));
        }
        if (request.containsKey("correo")) {
            cliente.setCorreo((String) request.get("correo"));
        }
        if (request.containsKey("telefono")) {
            cliente.setTelefono((String) request.get("telefono"));
        }
        if (request.containsKey("rol")) {
            String rolStr = (String) request.get("rol");
            if (rolStr != null && !rolStr.isEmpty()) {
                cliente.setRol(Rol.valueOf(rolStr.toUpperCase()));
            }
        }
        if (request.containsKey("contrasenna")) {
            String contrasenna = (String) request.get("contrasenna");
            if (contrasenna != null && !contrasenna.isEmpty()) {
                cliente.setContrasenna(passwordEncoder.encode(contrasenna));
            }
        }
        
        System.out.println("Actualizando usuario ID: " + id + " con rol: " + cliente.getRol());
        return clienteService.actualizar(id, cliente);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @Operation(
        summary = "Eliminar cliente",
        description = "Elimina un cliente del sistema según su ID (también elimina boletas, citas y carrito asociados)",
        responses = {
            @ApiResponse(responseCode = "204", description = "Cliente eliminado correctamente"),
            @ApiResponse(responseCode = "404", description = "Cliente no encontrado", content = @Content)
        }
    )
    public ResponseEntity<?> eliminarCliente(@PathVariable Long id){
        try {
            clienteService.eliminarCliente(id);
            return ResponseEntity.noContent().build();
        } catch (RuntimeException e) {
            if (e.getMessage().contains("no encontrado")) {
                return ResponseEntity.status(404).body(Map.of(
                    "error", "No encontrado",
                    "mensaje", e.getMessage()
                ));
            }
            return ResponseEntity.status(500).body(Map.of(
                "error", "Error al eliminar",
                "mensaje", e.getMessage()
            ));
        }
    }

    @PostMapping("/admin/crear")
    @Operation(
        summary = "Crear usuario (Admin)",
        description = "Solo admins pueden crear nuevos usuarios con rol específico",
        responses = {
            @ApiResponse(responseCode = "200", description = "Usuario creado correctamente",
                content = @Content(schema = @Schema(implementation = Cliente.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content),
            @ApiResponse(responseCode = "403", description = "No autorizado", content = @Content)
        }
    )
    public ResponseEntity<?> crearUsuarioAdmin(@RequestBody Map<String, Object> request) {
        try {
            String nombre = (String) request.get("nombre");
            String correo = (String) request.get("correo");
            String telefono = (String) request.get("telefono");
            String contrasenna = (String) request.get("contrasenna");
            String rolStr = (String) request.get("rol");

            if (nombre == null || nombre.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "El nombre es requerido"));
            }
            if (correo == null || correo.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "El correo es requerido"));
            }
            if (contrasenna == null || contrasenna.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "La contraseña es requerida"));
            }
            if (rolStr == null || rolStr.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "El rol es requerido"));
            }

            Rol rol;
            try {
                rol = Rol.valueOf(rolStr.toUpperCase());
            } catch (IllegalArgumentException e) {
                return ResponseEntity.badRequest().body(
                    Map.of("error", "Rol inválido. Valores permitidos: USER, ADMIN")
                );
            }

            Cliente cliente = new Cliente();
            cliente.setNombre(nombre);
            cliente.setCorreo(correo);
            cliente.setTelefono(telefono);
            cliente.setContrasenna(passwordEncoder.encode(contrasenna));
            cliente.setRol(rol);

            Cliente creado = clienteService.crear(cliente);
            
            System.out.println("Usuario creado por admin: " + correo + " con rol: " + rol);

            return ResponseEntity.ok(creado);
        } catch (Exception e) {
            System.err.println("Error al crear usuario: " + e.getMessage());
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}

