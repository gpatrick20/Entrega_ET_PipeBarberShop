package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.entities.Reserva;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;
import com.gpatrick20.pipebarbershop.repositories.ReservaRepo;

@Service
public class ReservaServiceImpl implements ReservaService {

    @Autowired
    private ReservaRepo reservaRepo;

    @Autowired
    private ClienteRepo clienteRepo;

    @Override
    public Reserva crear(Long clienteId, Reserva reserva) {
        if (reservaRepo.existsByFechaCita(reserva.getFechaCita())) {
            throw new RuntimeException("Ya existe una reserva en ese horario");
        }
        Cliente cliente = clienteRepo.findById(clienteId)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
        reserva.setCliente(cliente);
        reserva.setEstadoCita("PENDIENTE");
        return reservaRepo.save(reserva);
    }

    @Override
    public Reserva obtenerReserva(Long id) {
        return reservaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Reserva no encontrada"));
    }

    @Override
    public List<Reserva> listarReservas() {
        return (List<Reserva>) reservaRepo.findAll();
    }

    @Override
    public List<Reserva> listarPorCliente(Long clienteId) {
        return reservaRepo.findByClienteId(clienteId);
    }

    @Override
    public void eliminarReserva(Long id) {
        if (!reservaRepo.existsById(id)) {
            throw new RuntimeException("Reserva no encontrada");
        }
        reservaRepo.deleteById(id);
    }

}
