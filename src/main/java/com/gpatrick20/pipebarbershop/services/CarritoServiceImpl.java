package com.gpatrick20.pipebarbershop.services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gpatrick20.pipebarbershop.entities.Carrito;
import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.repositories.CarritoItemRepo;
import com.gpatrick20.pipebarbershop.repositories.CarritoRepo;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;

@Service
public class CarritoServiceImpl implements CarritoService {

    @Autowired
    private CarritoRepo carritoRepo;

    @Autowired
    private ClienteRepo clienteRepo;

    @Autowired
private CarritoItemRepo carritoItemRepo;

    @Override
    public Carrito obtenerPorCliente(Long clienteId) {
        Cliente cliente = clienteRepo.findById(clienteId)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));

        Carrito carrito = carritoRepo.findByCliente(cliente);

        if (carrito == null) {
            carrito = new Carrito();
            carrito.setCliente(cliente);
            carrito = carritoRepo.save(carrito);
        }

        return carrito;
    }

    @Override
    public Carrito crear(Long clienteId) {
        Cliente cliente = clienteRepo.findById(clienteId)
                .orElseThrow(() -> new RuntimeException("Cliente no encontrado"));
        Carrito carrito = new Carrito();
        carrito.setCliente(cliente);
        return carritoRepo.save(carrito);
    }

    @Override
public Carrito vaciar(Long carritoId) {
    Carrito carrito = carritoRepo.findById(carritoId)
        .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));

    carrito.getItems().size();

    carritoItemRepo.deleteAll(carrito.getItems());

    carrito.getItems().clear();

    return carritoRepo.save(carrito);
}



}
