package com.gpatrick20.pipebarbershop.repositories;

import java.util.List;

import org.springframework.data.repository.CrudRepository;

import com.gpatrick20.pipebarbershop.entities.Producto;

public interface ProductoRepo extends CrudRepository<Producto,Long>{
    
    List<Producto> findByActivoTrue();

}
