package com.gpatrick20.pipebarbershop.repositories;

import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.transaction.annotation.Transactional;

import com.gpatrick20.pipebarbershop.entities.DetalleBoleta;

public interface DetalleBoletaRepo extends CrudRepository<DetalleBoleta, Long> {

    @Modifying
    @Transactional
    @Query("UPDATE DetalleBoleta d SET d.producto = null WHERE d.producto.id = :productoId")
    void desvincularProducto(@Param("productoId") Long productoId);

}
