package com.gpatrick20.pipebarbershop.repositories;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.repository.CrudRepository;

import com.gpatrick20.pipebarbershop.entities.Reserva;

public interface ReservaRepo extends CrudRepository<Reserva,Long> {

    List<Reserva> findByClienteId(Long clienteId);

    boolean existsByFechaCita(LocalDateTime fechaCita);

}
