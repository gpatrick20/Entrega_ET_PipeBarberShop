package com.gpatrick20.pipebarbershop.repositories;

import org.springframework.data.repository.CrudRepository;
import com.gpatrick20.pipebarbershop.entities.CarritoItem;
import java.util.List;

public interface CarritoItemRepo extends CrudRepository<CarritoItem, Long> {

    List<CarritoItem> findByCarro_Id(Long carroId);

    CarritoItem findByCarro_IdAndProducto_Id(Long carroId, Long productoId);

}

