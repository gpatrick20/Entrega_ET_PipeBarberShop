package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.entities.Reserva;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;
import com.gpatrick20.pipebarbershop.repositories.ReservaRepo;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class ReservaServiceImplTest {

    @Mock
    private ReservaRepo reservaRepo;

    @Mock
    private ClienteRepo clienteRepo;

    @InjectMocks
    private ReservaServiceImpl reservaService;

    @Test
    void testCrearReservaExitoso() {
        Cliente cliente = new Cliente();
        cliente.setId(1L);

        Reserva reserva = new Reserva();
        reserva.setFechaCita(LocalDateTime.now());

        when(reservaRepo.existsByFechaCita(reserva.getFechaCita())).thenReturn(false);
        when(clienteRepo.findById(1L)).thenReturn(Optional.of(cliente));
        when(reservaRepo.save(reserva)).thenReturn(reserva);

        Reserva result = reservaService.crear(1L, reserva);

        assertNotNull(result);
        assertEquals("PENDIENTE", result.getEstadoCita());
        assertEquals(cliente, result.getCliente());
        verify(reservaRepo).save(reserva);
    }

    @Test
    void testCrearReservaHorarioOcupado() {
        Reserva reserva = new Reserva();
        reserva.setFechaCita(LocalDateTime.now());

        when(reservaRepo.existsByFechaCita(reserva.getFechaCita())).thenReturn(true);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> reservaService.crear(1L, reserva));

        assertEquals("Ya existe una reserva en ese horario", ex.getMessage());
    }

    @Test
    void testObtenerReservaExistente() {
        Reserva reserva = new Reserva();
        reserva.setId(10L);

        when(reservaRepo.findById(10L)).thenReturn(Optional.of(reserva));

        Reserva result = reservaService.obtenerReserva(10L);

        assertEquals(10L, result.getId());
        verify(reservaRepo).findById(10L);
    }

    @Test
    void testObtenerReservaNoExistente() {
        when(reservaRepo.findById(99L)).thenReturn(Optional.empty());

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> reservaService.obtenerReserva(99L));

        assertEquals("Reserva no encontrada", ex.getMessage());
    }

    @Test
    void testListarReservas() {
        Reserva r1 = new Reserva();
        Reserva r2 = new Reserva();
        when(reservaRepo.findAll()).thenReturn(Arrays.asList(r1, r2));

        List<Reserva> result = reservaService.listarReservas();

        assertEquals(2, result.size());
        verify(reservaRepo).findAll();
    }

    @Test
    void testListarPorCliente() {
        Reserva r1 = new Reserva();
        when(reservaRepo.findByClienteId(1L)).thenReturn(Arrays.asList(r1));

        List<Reserva> result = reservaService.listarPorCliente(1L);

        assertEquals(1, result.size());
        verify(reservaRepo).findByClienteId(1L);
    }

    @Test
    void testEliminarReservaExistente() {
        when(reservaRepo.existsById(1L)).thenReturn(true);

        reservaService.eliminarReserva(1L);

        verify(reservaRepo).deleteById(1L);
    }

    @Test
    void testEliminarReservaNoExistente() {
        when(reservaRepo.existsById(99L)).thenReturn(false);

        RuntimeException ex = assertThrows(RuntimeException.class,
                () -> reservaService.eliminarReserva(99L));

        assertEquals("Reserva no encontrada", ex.getMessage());
    }
}

