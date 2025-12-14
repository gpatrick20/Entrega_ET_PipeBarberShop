package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;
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
class ClienteServiceImplTest {

    @Mock
    private ClienteRepo clienteRepo;

    @InjectMocks
    private ClienteServiceImpl clienteService;

    @Test
    void testCrear() {
        Cliente cliente = new Cliente();
        cliente.setNombre("Juan");

        when(clienteRepo.save(cliente)).thenReturn(cliente);

        Cliente result = clienteService.crear(cliente);

        assertNotNull(result);
        assertEquals("Juan", result.getNombre());
        verify(clienteRepo).save(cliente);
    }

    @Test
    void testObtenerClienteExistente() {
        Cliente cliente = new Cliente();
        cliente.setId(1L);
        cliente.setNombre("Pedro");

        when(clienteRepo.findById(1L)).thenReturn(Optional.of(cliente));

        Cliente result = clienteService.obtenerCliente(1L);

        assertEquals("Pedro", result.getNombre());
        verify(clienteRepo).findById(1L);
    }

    @Test
    void testObtenerClienteNoExistente() {
        when(clienteRepo.findById(99L)).thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> clienteService.obtenerCliente(99L));

        assertEquals("Cliente no encontrado", ex.getMessage());
    }

    @Test
    void testListarClientes() {
        Cliente c1 = new Cliente();
        Cliente c2 = new Cliente();
        when(clienteRepo.findAll()).thenReturn(Arrays.asList(c1, c2));

        List<Cliente> result = clienteService.listarClientes();

        assertEquals(2, result.size());
        verify(clienteRepo).findAll();
    }

    @Test
    void testEliminarClienteExistente() {
        when(clienteRepo.existsById(1L)).thenReturn(true);

        clienteService.eliminarCliente(1L);

        verify(clienteRepo).deleteById(1L);
    }

    @Test
    void testEliminarClienteNoExistente() {
        when(clienteRepo.existsById(99L)).thenReturn(false);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> clienteService.eliminarCliente(99L));

        assertEquals("Cliente no encontrado", ex.getMessage());
    }

    @Test
    void testActualizar() {
        Cliente existente = new Cliente();
        existente.setId(1L);
        existente.setNombre("Viejo");
        existente.setCorreo("viejo@test.com");
        existente.setTelefono("111");

        Cliente actualizado = new Cliente();
        actualizado.setNombre("Nuevo");
        actualizado.setCorreo("nuevo@test.com");
        actualizado.setTelefono("222");

        when(clienteRepo.findById(1L)).thenReturn(Optional.of(existente));
        when(clienteRepo.save(existente)).thenReturn(existente);

        Cliente result = clienteService.actualizar(1L, actualizado);

        assertEquals("Nuevo", result.getNombre());
        assertEquals("nuevo@test.com", result.getCorreo());
        assertEquals("222", result.getTelefono());
        verify(clienteRepo).save(existente);
    }
}

