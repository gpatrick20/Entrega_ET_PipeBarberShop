package com.gpatrick20.pipebarbershop.controllers;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.gpatrick20.pipebarbershop.entities.Producto;
import com.gpatrick20.pipebarbershop.services.ProductoService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "http://localhost:5173")
@Tag(name = "Productos", description = "Operaciones CRUD sobre productos")
public class ProductoRestController {

    @Autowired
    private ProductoService productoService;

    @PostMapping
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @Operation(
        summary = "Crear producto",
        description = "Crea un nuevo producto en el sistema",
        responses = {
            @ApiResponse(responseCode = "201", description = "Producto creado correctamente",
                content = @Content(schema = @Schema(implementation = Producto.class))),
            @ApiResponse(responseCode = "400", description = "Datos inválidos", content = @Content)
        }
    )
    public ResponseEntity<Producto> crearProducto(@RequestBody Producto producto) {
        System.out.println("ProductoRestController.crearProducto() - Iniciando creación de producto");
        System.out.println("Producto recibido: " + producto.getNombre());
        Producto guardado = productoService.crear(producto);
        System.out.println("Producto guardado con ID: " + guardado.getId());
        return ResponseEntity.status(HttpStatus.CREATED).body(guardado);
    }

    @GetMapping("/{id}")
    @Operation(
        summary = "Obtener producto por ID",
        description = "Devuelve un producto específico según su ID",
        responses = {
            @ApiResponse(responseCode = "200", description = "Producto encontrado",
                content = @Content(schema = @Schema(implementation = Producto.class))),
            @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content)
        }
    )
    public Producto obtener(@PathVariable Long id){
        return productoService.obtenerProducto(id);
    }

    @GetMapping
    @Operation(
        summary = "Listar productos",
        description = "Devuelve una lista con todos los productos registrados (admin ve todos, clientes solo activos)",
        responses = {
            @ApiResponse(responseCode = "200", description = "Lista de productos obtenida",
                content = @Content(schema = @Schema(implementation = Producto.class)))
        }
    )
    public List<Producto> listaProductos(){
        return productoService.listarProductos();
    }

    @GetMapping("/activos")
    @Operation(
        summary = "Listar productos activos",
        description = "Devuelve solo los productos activos (para catálogo de clientes)",
        responses = {
            @ApiResponse(responseCode = "200", description = "Lista de productos activos",
                content = @Content(schema = @Schema(implementation = Producto.class)))
        }
    )
    public List<Producto> listaProductosActivos(){
        return productoService.listarProductosActivos();
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @Operation(
        summary = "Actualizar producto",
        description = "Actualiza los datos de un producto existente",
        responses = {
            @ApiResponse(responseCode = "200", description = "Producto actualizado correctamente",
                content = @Content(schema = @Schema(implementation = Producto.class))),
            @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content)
        }
    )
    public Producto actualizar(@PathVariable Long id,@RequestBody Producto producto){
        return productoService.actualizar(id, producto);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @Operation(
        summary = "Eliminar producto",
        description = "Elimina un producto del sistema según su ID",
        responses = {
            @ApiResponse(responseCode = "204", description = "Producto eliminado correctamente"),
            @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content)
        }
    )
    public void eliminarProducto(@PathVariable Long id){
        productoService.eliminarProducto(id);
    }

    @PatchMapping("/{id}/desactivar")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @Operation(
        summary = "Desactivar producto",
        description = "Marca un producto como inactivo sin eliminarlo",
        responses = {
            @ApiResponse(responseCode = "200", description = "Producto desactivado correctamente",
                content = @Content(schema = @Schema(implementation = Producto.class))),
            @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content)
        }
    )
    public ResponseEntity<Producto> desactivar(@PathVariable Long id){
        return ResponseEntity.ok(productoService.desactivar(id));
    }

    @PatchMapping("/{id}/activar")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @Operation(
        summary = "Activar producto",
        description = "Marca un producto como activo para que aparezca en el catálogo",
        responses = {
            @ApiResponse(responseCode = "200", description = "Producto activado correctamente",
                content = @Content(schema = @Schema(implementation = Producto.class))),
            @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content)
        }
    )
    public ResponseEntity<Producto> activar(@PathVariable Long id){
        return ResponseEntity.ok(productoService.activar(id));
    }

    @PutMapping("/{id}/stock")
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @Operation(
        summary = "Actualizar stock de producto",
        description = "Permite modificar el stock de un producto existente",
        responses = {
            @ApiResponse(responseCode = "200", description = "Stock actualizado correctamente",
                content = @Content(schema = @Schema(implementation = Producto.class))),
            @ApiResponse(responseCode = "404", description = "Producto no encontrado", content = @Content)
        }
    )
    public Producto actualizarStock(@PathVariable Long id, @RequestBody Map<String, Integer> request) {
        Integer nuevoStock = request.get("stock");
        return productoService.actualizarStock(id, nuevoStock);
    }
}

