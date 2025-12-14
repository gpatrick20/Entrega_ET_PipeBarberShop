package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import com.gpatrick20.pipebarbershop.entities.Reserva;

public interface ReservaService {
    Reserva crear(Long clienteId,Reserva reserva);
    Reserva obtenerReserva(Long id);
    List<Reserva>listarReservas();
    List<Reserva>listarPorCliente(Long clienteId);
    void eliminarReserva(Long id);

}
