package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import com.gpatrick20.pipebarbershop.entities.Cliente;

public interface ClienteService {
    Cliente crear(Cliente cliente);
    Cliente obtenerCliente(Long id);
    List<Cliente> listarClientes();
    void eliminarCliente(Long id);
    Cliente actualizar(Long id,Cliente clienteActualizado);

}
