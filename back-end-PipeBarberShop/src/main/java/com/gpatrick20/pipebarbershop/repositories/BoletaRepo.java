package com.gpatrick20.pipebarbershop.repositories;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;

import com.gpatrick20.pipebarbershop.entities.Boleta;
import com.gpatrick20.pipebarbershop.entities.Cliente;

public interface BoletaRepo extends CrudRepository<Boleta, Long> {

    List<Boleta> findByCliente(Cliente cliente);

    List<Boleta> findByClienteId(Long clienteId);

    Boleta findByNumeroBoleta(String numeroBoleta);
    
    @Query(value = "SELECT * FROM boleta ORDER BY id DESC LIMIT 1", nativeQuery = true)
    Optional<Boleta> findLastBoleta();
}
