package com.gpatrick20.pipebarbershop.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.gpatrick20.pipebarbershop.entities.CarritoItem;
import com.gpatrick20.pipebarbershop.services.CarritoItemService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;

@RestController
@RequestMapping("/api/carrito-items")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Carrito Items", description = "Operaciones sobre los ítems del carrito de compras")
public class CarritoItemRestController {

   @Autowired
   private CarritoItemService carritoItemService;
   
   @PostMapping("/carro/{carroId}/producto/{productoId}")
   @Operation(
       summary = "Agregar producto al carrito",
       description = "Agrega un producto específico al carrito indicado con una cantidad determinada",
       responses = {
           @ApiResponse(responseCode = "200", description = "Producto agregado correctamente",
               content = @Content(schema = @Schema(implementation = CarritoItem.class))),
           @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
       }
   )
   public CarritoItem agregarProducto(@PathVariable Long carroId,
                                      @PathVariable Long productoId,
                                      @RequestBody Map<String,Integer> request){
       Integer cantidad = request.get("cantidad");
       return carritoItemService.agregarProducto(carroId, productoId, cantidad);
   }

   @GetMapping("/carro/{carroId}")
   @Operation(
       summary = "Listar ítems del carrito",
       description = "Devuelve todos los ítems asociados a un carrito específico",
       responses = {
           @ApiResponse(responseCode = "200", description = "Lista de ítems obtenida",
               content = @Content(schema = @Schema(implementation = CarritoItem.class)))
       }
   )
   public List<CarritoItem> listaItems(@PathVariable Long carroId){
       return carritoItemService.listarPorCarrito(carroId);
   }

   @PutMapping("/{itemId}/cantidad")
   @Operation(
       summary = "Actualizar cantidad de un ítem",
       description = "Permite modificar la cantidad de un producto ya existente en el carrito",
       responses = {
           @ApiResponse(responseCode = "200", description = "Cantidad actualizada",
               content = @Content(schema = @Schema(implementation = CarritoItem.class))),
           @ApiResponse(responseCode = "404", description = "Ítem no encontrado", content = @Content)
       }
   )
   public CarritoItem actualizarCantidad(@PathVariable Long itemId,
                                         @RequestBody Map<String,Integer> request){
       Integer nuevaCantidad = request.get("cantidad");
       return carritoItemService.actualizarCantidad(itemId, nuevaCantidad);
   }

   @DeleteMapping("/{itemId}")
   @Operation(
       summary = "Eliminar ítem del carrito",
       description = "Elimina un ítem específico del carrito",
       responses = {
           @ApiResponse(responseCode = "204", description = "Ítem eliminado correctamente"),
           @ApiResponse(responseCode = "404", description = "Ítem no encontrado", content = @Content)
       }
   )
   public ResponseEntity<Void> eliminarItem(@PathVariable Long itemId) {
       carritoItemService.eliminarItem(itemId);
       return ResponseEntity.noContent().build();
   }
}

