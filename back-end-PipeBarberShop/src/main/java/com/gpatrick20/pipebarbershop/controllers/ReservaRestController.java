package com.gpatrick20.pipebarbershop.controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.gpatrick20.pipebarbershop.entities.Reserva;
import com.gpatrick20.pipebarbershop.services.ReservaService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;

@RestController
@RequestMapping("/api/reservas")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Reservas", description = "Operaciones para gestionar reservas de clientes")
public class ReservaRestController {

    @Autowired
    private ReservaService reservaService;

    @PostMapping("/cliente/{clienteId}")
    @Operation(
        summary = "Crear reserva",
        description = "Crea una nueva reserva asociada a un cliente",
        responses = {
            @ApiResponse(responseCode = "200", description = "Reserva creada correctamente",
                content = @Content(schema = @Schema(implementation = Reserva.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
        }
    )
    public Reserva crear(@PathVariable Long clienteId, @RequestBody Reserva reserva) {
        return reservaService.crear(clienteId, reserva);
    }

    @GetMapping("/{id}")
    @Operation(
        summary = "Obtener reserva por ID",
        description = "Devuelve una reserva específica según su ID",
        responses = {
            @ApiResponse(responseCode = "200", description = "Reserva encontrada",
                content = @Content(schema = @Schema(implementation = Reserva.class))),
            @ApiResponse(responseCode = "404", description = "Reserva no encontrada", content = @Content)
        }
    )
    public Reserva obtenerReserva(@PathVariable Long id){
        return reservaService.obtenerReserva(id);
    }

    @GetMapping
    @Operation(
        summary = "Listar todas las reservas",
        description = "Devuelve una lista con todas las reservas registradas",
        responses = {
            @ApiResponse(responseCode = "200", description = "Lista de reservas obtenida",
                content = @Content(schema = @Schema(implementation = Reserva.class)))
        }
    )
    public List<Reserva> listarReservas(){
        return reservaService.listarReservas();
    }

    @GetMapping("/cliente/{clienteId}")
    @Operation(
        summary = "Listar reservas por cliente",
        description = "Devuelve todas las reservas asociadas a un cliente específico",
        responses = {
            @ApiResponse(responseCode = "200", description = "Lista de reservas obtenida",
                content = @Content(schema = @Schema(implementation = Reserva.class))),
            @ApiResponse(responseCode = "404", description = "Cliente no encontrado", content = @Content)
        }
    )
    public List<Reserva> listarPorCliente(@PathVariable Long clienteId){
        return reservaService.listarPorCliente(clienteId);
    }

    @DeleteMapping("/{id}")
    @Operation(
        summary = "Eliminar reserva",
        description = "Elimina una reserva del sistema según su ID",
        responses = {
            @ApiResponse(responseCode = "204", description = "Reserva eliminada correctamente"),
            @ApiResponse(responseCode = "404", description = "Reserva no encontrada", content = @Content)
        }
    )
    public void eliminar(@PathVariable Long id){
        reservaService.eliminarReserva(id);
    }
}

