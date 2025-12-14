package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Carrito;
import com.gpatrick20.pipebarbershop.entities.CarritoItem;
import com.gpatrick20.pipebarbershop.entities.Producto;
import com.gpatrick20.pipebarbershop.repositories.CarritoItemRepo;
import com.gpatrick20.pipebarbershop.repositories.CarritoRepo;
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
class CarritoItemServiceImplTest {

    @Mock
    private CarritoItemRepo carritoItemRepo;

    @Mock
    private CarritoRepo carritoRepo;

    @Mock
    private ProductoRepo productoRepo;

    @InjectMocks
    private CarritoItemServiceImpl carritoItemService;

    @Test
    void testAgregarProductoNuevo() {
        Carrito carrito = new Carrito();
        carrito.setId(1L);
        Producto producto = new Producto();
        producto.setId(2L);

        when(carritoRepo.findById(1L)).thenReturn(Optional.of(carrito));
        when(productoRepo.findById(2L)).thenReturn(Optional.of(producto));
        when(carritoItemRepo.findByCarro_IdAndProducto_Id(1L, 2L)).thenReturn(null);

        CarritoItem nuevo = new CarritoItem();
        nuevo.setId(10L);
        nuevo.setCarro(carrito);
        nuevo.setProducto(producto);
        nuevo.setCantidad(3);

        when(carritoItemRepo.save(any(CarritoItem.class))).thenReturn(nuevo);

        CarritoItem result = carritoItemService.agregarProducto(1L, 2L, 3);

        assertNotNull(result);
        assertEquals(3, result.getCantidad());
        verify(carritoItemRepo).save(any(CarritoItem.class));
    }

    @Test
    void testAgregarProductoExistente() {
        Carrito carrito = new Carrito();
        carrito.setId(1L);
        Producto producto = new Producto();
        producto.setId(2L);

        CarritoItem existente = new CarritoItem();
        existente.setId(5L);
        existente.setCarro(carrito);
        existente.setProducto(producto);
        existente.setCantidad(2);

        when(carritoRepo.findById(1L)).thenReturn(Optional.of(carrito));
        when(productoRepo.findById(2L)).thenReturn(Optional.of(producto));
        when(carritoItemRepo.findByCarro_IdAndProducto_Id(1L, 2L)).thenReturn(existente);

        when(carritoItemRepo.save(existente)).thenReturn(existente);

        CarritoItem result = carritoItemService.agregarProducto(1L, 2L, 3);

        assertEquals(5, result.getCantidad()); // 2 + 3
        verify(carritoItemRepo).save(existente);
    }

    @Test
    void testEliminarItem() {
        carritoItemService.eliminarItem(7L);
        verify(carritoItemRepo).deleteById(7L);
    }

    @Test
    void testListarPorCarrito() {
        CarritoItem item1 = new CarritoItem();
        CarritoItem item2 = new CarritoItem();
        when(carritoItemRepo.findByCarro_Id(1L)).thenReturn(Arrays.asList(item1, item2));

        List<CarritoItem> result = carritoItemService.listarPorCarrito(1L);

        assertEquals(2, result.size());
        verify(carritoItemRepo).findByCarro_Id(1L);
    }

    @Test
    void testActualizarCantidad() {
        CarritoItem item = new CarritoItem();
        item.setId(9L);
        item.setCantidad(2);

        when(carritoItemRepo.findById(9L)).thenReturn(Optional.of(item));
        when(carritoItemRepo.save(item)).thenReturn(item);

        CarritoItem result = carritoItemService.actualizarCantidad(9L, 10);

        assertEquals(10, result.getCantidad());
        verify(carritoItemRepo).save(item);
    }
}
