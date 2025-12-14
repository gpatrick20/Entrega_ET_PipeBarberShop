package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import com.gpatrick20.pipebarbershop.entities.Producto;

public interface ProductoService {

    Producto crear(Producto producto);
    Producto obtenerProducto(Long id);
    List<Producto> listarProductos();
    List<Producto> listarProductosActivos();
    void eliminarProducto(Long id);
    Producto actualizar(Long id,Producto productoActualizado);
    Producto desactivar(Long id);
    Producto activar(Long id);
    Producto actualizarStock(Long id,Integer nuevoStock);

}
