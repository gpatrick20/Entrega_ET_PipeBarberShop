package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;

@Service
public class ClienteServiceImpl implements ClienteService {

    @Autowired
    private ClienteRepo clienteRepo;

    @Override
    public Cliente crear(Cliente cliente) {
        return clienteRepo.save(cliente);
    }

    @Override
    public Cliente obtenerCliente(Long id) {
        return clienteRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
    }

    @Override
    public List<Cliente> listarClientes() {
        return (List<Cliente>) clienteRepo.findAll();
    }

    @Override
    public void eliminarCliente(Long id) {
        if (!clienteRepo.existsById(id)) {
            throw new RuntimeException("Cliente no encontrado");
        }
        clienteRepo.deleteById(id);
    }

    @Override
    public Cliente actualizar(Long id, Cliente clienteActualizado) {
        Cliente existente = obtenerCliente(id);
        existente.setNombre(clienteActualizado.getNombre());
        existente.setCorreo(clienteActualizado.getCorreo());
        existente.setTelefono(clienteActualizado.getTelefono());
        
        if (clienteActualizado.getRol() != null) {
            existente.setRol(clienteActualizado.getRol());
        }
        
        if (clienteActualizado.getContrasenna() != null && !clienteActualizado.getContrasenna().isEmpty()) {
            existente.setContrasenna(clienteActualizado.getContrasenna());
        }
        
        return clienteRepo.save(existente);
    }

}
