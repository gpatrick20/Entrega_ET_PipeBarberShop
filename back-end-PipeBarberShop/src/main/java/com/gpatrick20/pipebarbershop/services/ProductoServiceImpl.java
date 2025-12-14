package com.gpatrick20.pipebarbershop.services;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.gpatrick20.pipebarbershop.entities.Producto;
import com.gpatrick20.pipebarbershop.repositories.DetalleBoletaRepo;
import com.gpatrick20.pipebarbershop.repositories.ProductoRepo;

@Service
public class ProductoServiceImpl implements ProductoService {

    @Autowired
    private ProductoRepo productoRepo;

    @Autowired
    private DetalleBoletaRepo detalleBoletaRepo;

    @Override
    public Producto crear(Producto producto){
        return productoRepo.save(producto);
    }

    @Override
    public Producto obtenerProducto(Long id) {
        return productoRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
    }

    @Override
    public List<Producto> listarProductos() {
        return (List<Producto>) productoRepo.findAll();
    }

    @Override
    public List<Producto> listarProductosActivos() {
        return productoRepo.findByActivoTrue();
    }

    @Override
    public void eliminarProducto(Long id) {
        if (!productoRepo.existsById(id)) {
            throw new RuntimeException("Producto no encontrado");
        }
        detalleBoletaRepo.desvincularProducto(id);
        
        productoRepo.deleteById(id);
    }

    @Override
    public Producto actualizar(Long id, Producto productoActualizado) {
        Producto existente = obtenerProducto(id);
        existente.setNombre(productoActualizado.getNombre());
        existente.setDescripcion(productoActualizado.getDescripcion());
        existente.setPrecio(productoActualizado.getPrecio());
        existente.setActivo(productoActualizado.getActivo());
        existente.setStock(productoActualizado.getStock());
        existente.setImagen(productoActualizado.getImagen());
        return productoRepo.save(existente);
    }

    @Override
    public Producto desactivar(Long id) {
        Producto producto = obtenerProducto(id);
        producto.setActivo(false);
        return productoRepo.save(producto);
    }

    @Override
    public Producto activar(Long id) {
        Producto producto = obtenerProducto(id);
        producto.setActivo(true);
        return productoRepo.save(producto);
    }

    @Override
    public Producto actualizarStock(Long id, Integer nuevoStock) {
        Producto producto = productoRepo.findById(id)
            .orElseThrow(() -> new RuntimeException("Producto no encontrado"));
        producto.setStock(nuevoStock);
        return productoRepo.save(producto);
    }

}
