package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Producto;
import com.gpatrick20.pipebarbershop.repositories.DetalleBoletaRepo;
import com.gpatrick20.pipebarbershop.repositories.ProductoRepo;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ProductoServiceImplTest {

    @Mock
    private ProductoRepo productoRepo;

    @Mock
    private DetalleBoletaRepo detalleBoletaRepo;

    @InjectMocks
    private ProductoServiceImpl productoService;

    @Test
    void testCrear() {
        Producto producto = new Producto();
        producto.setNombre("Brocha");

        when(productoRepo.save(producto)).thenReturn(producto);

        Producto result = productoService.crear(producto);

        assertNotNull(result);
        assertEquals("Brocha", result.getNombre());
        verify(productoRepo).save(producto);
    }

    @Test
    void testObtenerProductoExistente() {
        Producto producto = new Producto();
        producto.setId(1L);
        producto.setNombre("Capa");

        when(productoRepo.findById(1L)).thenReturn(Optional.of(producto));

        Producto result = productoService.obtenerProducto(1L);

        assertEquals("Capa", result.getNombre());
        verify(productoRepo).findById(1L);
    }

    @Test
    void testObtenerProductoNoExistente() {
        when(productoRepo.findById(99L)).thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> productoService.obtenerProducto(99L));

        assertEquals("Producto no encontrado", ex.getMessage());
    }

    @Test
    void testListarProductos() {
        Producto p1 = new Producto();
        Producto p2 = new Producto();
        when(productoRepo.findAll()).thenReturn(Arrays.asList(p1, p2));

        List<Producto> result = productoService.listarProductos();

        assertEquals(2, result.size());
        verify(productoRepo).findAll();
    }

    @Test
    void testEliminarProductoExistente() {
        when(productoRepo.existsById(1L)).thenReturn(true);

        productoService.eliminarProducto(1L);

        verify(detalleBoletaRepo).desvincularProducto(1L);
        verify(productoRepo).deleteById(1L);
    }

    @Test
    void testEliminarProductoNoExistente() {
        when(productoRepo.existsById(99L)).thenReturn(false);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> productoService.eliminarProducto(99L));

        assertEquals("Producto no encontrado", ex.getMessage());
    }

    @Test
    void testActualizar() {
        Producto existente = new Producto();
        existente.setId(1L);
        existente.setNombre("Viejo");

        Producto actualizado = new Producto();
        actualizado.setNombre("Nuevo");
        actualizado.setDescripcion("desc");
        actualizado.setPrecio(100L); 
        actualizado.setActivo(true);
        actualizado.setStock(5);
        actualizado.setImagen("img.jpg");

        when(productoRepo.findById(1L)).thenReturn(Optional.of(existente));
        when(productoRepo.save(existente)).thenReturn(existente);

        Producto result = productoService.actualizar(1L, actualizado);

        assertEquals("Nuevo", result.getNombre());
        assertEquals("desc", result.getDescripcion());
        assertEquals(100L, result.getPrecio());
        assertTrue(result.getActivo());
        assertEquals(5, result.getStock());
        assertEquals("img.jpg", result.getImagen());
        verify(productoRepo).save(existente);
    }

    @Test
    void testDesactivar() {
        Producto producto = new Producto();
        producto.setId(1L);
        producto.setActivo(true);

        when(productoRepo.findById(1L)).thenReturn(Optional.of(producto));
        when(productoRepo.save(producto)).thenReturn(producto);

        Producto result = productoService.desactivar(1L);

        assertFalse(result.getActivo());
        verify(productoRepo).save(producto);
    }

    @Test
    void testActualizarStock() {
        Producto producto = new Producto();
        producto.setId(1L);
        producto.setStock(2);

        when(productoRepo.findById(1L)).thenReturn(Optional.of(producto));
        when(productoRepo.save(producto)).thenReturn(producto);

        Producto result = productoService.actualizarStock(1L, 10);

        assertEquals(10, result.getStock());
        verify(productoRepo).save(producto);
    }
}

