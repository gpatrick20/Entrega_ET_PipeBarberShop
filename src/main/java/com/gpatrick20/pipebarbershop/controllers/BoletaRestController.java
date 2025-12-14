package com.gpatrick20.pipebarbershop.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.gpatrick20.pipebarbershop.entities.Boleta;
import com.gpatrick20.pipebarbershop.services.BoletaService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;

import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;

@RestController
@RequestMapping("/api/boletas")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Boletas", description = "Operaciones de boletas de compra")
public class BoletaRestController {

    @Autowired
    private BoletaService boletaService;

    @PostMapping
    @Operation(
        summary = "Crear nueva boleta",
        description = "Crea una nueva boleta de compra",
        responses = {
            @ApiResponse(responseCode = "201", description = "Boleta creada exitosamente"),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content),
            @ApiResponse(responseCode = "404", description = "Cliente no encontrado", content = @Content)
        }
    )
    public ResponseEntity<?> crearBoleta(@RequestBody Map<String, Object> request) {
        try {
            if (!request.containsKey("clienteId") || request.get("clienteId") == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "clienteId es requerido"));
            }
            if (!request.containsKey("items") || request.get("items") == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "items es requerido"));
            }
            if (!request.containsKey("subtotal") || request.get("subtotal") == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "subtotal es requerido"));
            }
            if (!request.containsKey("iva") || request.get("iva") == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "iva es requerido"));
            }
            if (!request.containsKey("total") || request.get("total") == null) {
                return ResponseEntity.badRequest().body(Map.of("error", "total es requerido"));
            }
            
            Boleta boleta = boletaService.crearBoleta(request);
            
            List<Map<String, Object>> detallesMap = boleta.getDetalles().stream().map(d -> Map.of(
                "id", d.getId(),
                "cantidad", d.getCantidad(),
                "precioUnitario", d.getPrecioUnitario(),
                "subtotal", d.getSubtotal(),
                "producto", Map.of(
                    "id", d.getProducto().getId(),
                    "nombre", d.getProducto().getNombre(),
                    "precio", d.getProducto().getPrecio()
                )
            )).collect(java.util.stream.Collectors.toList());
            
            return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
                "id", boleta.getId(),
                "numeroBoleta", boleta.getNumeroBoleta(),
                "fecha", boleta.getFecha(),
                "subtotal", boleta.getSubtotal(),
                "iva", boleta.getIva(),
                "total", boleta.getTotal(),
                "estado", boleta.getEstado(),
                "detalles", detallesMap,
                "cliente", Map.of(
                    "id", boleta.getCliente().getId(),
                    "nombre", boleta.getCliente().getNombre(),
                    "correo", boleta.getCliente().getCorreo(),
                    "telefono", boleta.getCliente().getTelefono()
                )
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        } catch (Exception e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Error al crear boleta: " + e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    @Operation(
        summary = "Obtener boleta por ID",
        description = "Devuelve una boleta específica",
        responses = {
            @ApiResponse(responseCode = "200", description = "Boleta encontrada"),
            @ApiResponse(responseCode = "404", description = "Boleta no encontrada", content = @Content)
        }
    )
    public ResponseEntity<Boleta> obtenerBoletaPorId(@PathVariable Long id) {
        try {
            Boleta boleta = boletaService.obtenerBoletaPorId(id);
            return ResponseEntity.ok(boleta);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/cliente/{clienteId}")
    @Operation(
        summary = "Obtener boletas por cliente",
        description = "Devuelve todas las boletas de un cliente",
        responses = {
            @ApiResponse(responseCode = "200", description = "Boletas encontradas"),
            @ApiResponse(responseCode = "404", description = "Cliente no encontrado", content = @Content)
        }
    )
    public ResponseEntity<List<Boleta>> obtenerBoletasPorCliente(@PathVariable Long clienteId) {
        try {
            List<Boleta> boletas = boletaService.obtenerBoletasPorClienteId(clienteId);
            return ResponseEntity.ok(boletas);
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping
    @Operation(
        summary = "Obtener todas las boletas",
        description = "Devuelve todas las boletas del sistema",
        responses = {
            @ApiResponse(responseCode = "200", description = "Boletas encontradas")
        }
    )
    public ResponseEntity<List<Boleta>> obtenerTodasLasBoletas() {
        List<Boleta> boletas = boletaService.obtenerTodasLasBoletas();
        return ResponseEntity.ok(boletas);
    }

    @DeleteMapping("/{id}")
    @Operation(
        summary = "Eliminar boleta",
        description = "Elimina una boleta",
        responses = {
            @ApiResponse(responseCode = "204", description = "Boleta eliminada"),
            @ApiResponse(responseCode = "404", description = "Boleta no encontrada", content = @Content)
        }
    )
    public ResponseEntity<Void> eliminarBoleta(@PathVariable Long id) {
        try {
            boletaService.eliminarBoleta(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }
}
