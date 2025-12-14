package com.gpatrick20.pipebarbershop.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.gpatrick20.pipebarbershop.entities.Carrito;
import com.gpatrick20.pipebarbershop.entities.CarritoItem;
import com.gpatrick20.pipebarbershop.services.CarritoService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;

@RestController
@RequestMapping("/api/carros")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Carrito", description = "Operaciones sobre el carrito de compras")
public class CarritoRestController {

    @Autowired
    private CarritoService carritoService;

    @GetMapping("/cliente/{clienteId}")
    @Operation(
        summary = "Obtener carrito por cliente",
        description = "Devuelve el carrito asociado a un cliente específico",
        responses = {
            @ApiResponse(responseCode = "200", description = "Carrito encontrado",
                content = @Content(schema = @Schema(implementation = Carrito.class))),
            @ApiResponse(responseCode = "404", description = "Cliente o carrito no encontrado", content = @Content)
        }
    )
    public Carrito obtenerCarroPorCliente(@PathVariable Long clienteId){
        return carritoService.obtenerPorCliente(clienteId);
    }

    @DeleteMapping("/cliente/{clienteId}/vaciar")
    @Operation(
        summary = "Vaciar carrito",
        description = "Elimina todos los ítems del carrito de un cliente",
        responses = {
            @ApiResponse(responseCode = "204", description = "Carrito vaciado correctamente"),
            @ApiResponse(responseCode = "404", description = "Carrito no encontrado", content = @Content)
        }
    )
    public ResponseEntity<?> vaciarPorCliente(@PathVariable Long clienteId) {
        Carrito carro = carritoService.obtenerPorCliente(clienteId);
        carritoService.vaciar(carro.getId());
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/cliente/{clienteId}/cantidad")
    @Operation(
        summary = "Obtener cantidad total de ítems",
        description = "Devuelve la suma de cantidades de todos los ítems en el carrito de un cliente",
        responses = {
            @ApiResponse(responseCode = "200", description = "Cantidad obtenida correctamente",
                content = @Content(schema = @Schema(implementation = Integer.class))),
            @ApiResponse(responseCode = "404", description = "Carrito no encontrado", content = @Content)
        }
    )
    public int obtenerCantidadTotal(@PathVariable Long clienteId) {
        Carrito carrito = carritoService.obtenerPorCliente(clienteId);
        return carrito.getItems().stream()
                      .mapToInt(CarritoItem::getCantidad)
                      .sum();
    }
}

