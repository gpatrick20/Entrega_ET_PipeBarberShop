package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gpatrick20.pipebarbershop.entities.Carrito;
import com.gpatrick20.pipebarbershop.entities.CarritoItem;
import com.gpatrick20.pipebarbershop.entities.Producto;
import com.gpatrick20.pipebarbershop.repositories.CarritoItemRepo;
import com.gpatrick20.pipebarbershop.repositories.CarritoRepo;
import com.gpatrick20.pipebarbershop.repositories.ProductoRepo;

@Service
public class CarritoItemServiceImpl implements CarritoItemService {

    @Autowired
    private CarritoItemRepo carritoItemRepo;

    @Autowired
    private CarritoRepo carritoRepo;

    @Autowired
    private ProductoRepo productoRepo;

    @Override
public CarritoItem agregarProducto(Long carritoId, Long productoId, Integer cantidad) {
    Carrito carrito = carritoRepo.findById(carritoId)
            .orElseThrow(() -> new RuntimeException("Carrito no encontrado"));
    Producto producto = productoRepo.findById(productoId)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

    CarritoItem existente = carritoItemRepo.findByCarro_IdAndProducto_Id(carritoId, productoId);

    if (existente != null) {
        existente.setCantidad(existente.getCantidad() + cantidad);
        return carritoItemRepo.save(existente);
    } else {
        CarritoItem item = new CarritoItem();
        item.setCarro(carrito);
        item.setProducto(producto);
        item.setCantidad(cantidad);
        return carritoItemRepo.save(item);
    }
}


    @Override
    public void eliminarItem(Long itemId) {
        carritoItemRepo.deleteById(itemId);
    }

    @Override
    public List<CarritoItem> listarPorCarrito(Long carroId) {
        return carritoItemRepo.findByCarro_Id(carroId);
    }

    @Override
    public CarritoItem actualizarCantidad(Long itemId, Integer nuevaCantidad) {
        CarritoItem item = carritoItemRepo.findById(itemId)
                .orElseThrow(() -> new RuntimeException("Item no encontrado"));
        item.setCantidad(nuevaCantidad);
        return carritoItemRepo.save(item);
    }



}
