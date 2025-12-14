package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Carrito;

public interface CarritoService {
    Carrito obtenerPorCliente(Long clienteId);
    Carrito crear(Long clienteId);
    Carrito vaciar(Long carritoId);

}
