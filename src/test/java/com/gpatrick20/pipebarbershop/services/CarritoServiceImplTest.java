package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Carrito;
import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.repositories.CarritoItemRepo;
import com.gpatrick20.pipebarbershop.repositories.CarritoRepo;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Collections;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class CarritoServiceImplTest {

    @Mock
    private CarritoRepo carritoRepo;

    @Mock
    private ClienteRepo clienteRepo;

    @Mock
    private CarritoItemRepo carritoItemRepo;

    @InjectMocks
    private CarritoServiceImpl carritoService;

    @Test
    void testObtenerPorCliente_CarroExistente() {
        Cliente cliente = new Cliente();
        cliente.setId(1L);
        Carrito carrito = new Carrito();
        carrito.setId(10L);
        carrito.setCliente(cliente);

        when(clienteRepo.findById(1L)).thenReturn(Optional.of(cliente));
        when(carritoRepo.findByCliente(cliente)).thenReturn(carrito);

        Carrito result = carritoService.obtenerPorCliente(1L);

        assertNotNull(result);
        assertEquals(10L, result.getId());
        verify(carritoRepo, never()).save(any(Carrito.class)); // no se crea uno nuevo
    }

    @Test
    void testObtenerPorCliente_CarroNuevo() {
        Cliente cliente = new Cliente();
        cliente.setId(1L);

        when(clienteRepo.findById(1L)).thenReturn(Optional.of(cliente));
        when(carritoRepo.findByCliente(cliente)).thenReturn(null);
        when(carritoRepo.save(any(Carrito.class))).thenAnswer(inv -> {
            Carrito c = inv.getArgument(0);
            c.setId(99L);
            return c;
        });

        Carrito result = carritoService.obtenerPorCliente(1L);

        assertNotNull(result);
        assertEquals(99L, result.getId());
        verify(carritoRepo).save(any(Carrito.class));
    }

    @Test
    void testCrear() {
        Cliente cliente = new Cliente();
        cliente.setId(1L);

        when(clienteRepo.findById(1L)).thenReturn(Optional.of(cliente));
        when(carritoRepo.save(any(Carrito.class))).thenAnswer(inv -> {
            Carrito c = inv.getArgument(0);
            c.setId(50L);
            return c;
        });

        Carrito result = carritoService.crear(1L);

        assertNotNull(result);
        assertEquals(50L, result.getId());
        assertEquals(cliente, result.getCliente());
        verify(carritoRepo).save(any(Carrito.class));
    }

    @Test
    void testVaciar() {
        Carrito carrito = new Carrito();
        carrito.setId(1L);
        carrito.setItems(Collections.emptyList());

        when(carritoRepo.findById(1L)).thenReturn(Optional.of(carrito));
        when(carritoRepo.save(carrito)).thenReturn(carrito);

        Carrito result = carritoService.vaciar(1L);

        assertNotNull(result);
        verify(carritoItemRepo).deleteAll(carrito.getItems());
        verify(carritoRepo).save(carrito);
    }
}

