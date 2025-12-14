package com.gpatrick20.pipebarbershop.repositories;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ClienteRepo extends JpaRepository<Cliente, Long> {
    Optional<Cliente> findByCorreo(String correo);
}

