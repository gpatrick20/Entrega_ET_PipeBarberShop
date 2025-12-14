package com.gpatrick20.pipebarbershop.repositories;

import org.springframework.data.repository.CrudRepository;

import com.gpatrick20.pipebarbershop.entities.Carrito;
import com.gpatrick20.pipebarbershop.entities.Cliente;

public interface CarritoRepo extends CrudRepository<Carrito,Long> {

    Carrito findByCliente(Cliente cliente);

}
