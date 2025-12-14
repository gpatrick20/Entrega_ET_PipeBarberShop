package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import com.gpatrick20.pipebarbershop.entities.CarritoItem;

public interface CarritoItemService {
    CarritoItem agregarProducto(Long carritoId,Long productoId,Integer cantidad);
    void eliminarItem(Long itemId);
    List<CarritoItem>listarPorCarrito(Long carritoId);
    CarritoItem actualizarCantidad(Long itemId,Integer nuevaCantidad);
}
