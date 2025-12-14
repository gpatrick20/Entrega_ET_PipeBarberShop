package com.gpatrick20.pipebarbershop.services;

import java.util.List;
import java.util.Map;

import com.gpatrick20.pipebarbershop.entities.Boleta;

public interface BoletaService {

    Boleta crearBoleta(Map<String, Object> request);

    Boleta obtenerBoletaPorId(Long id);

    List<Boleta> obtenerBoletasPorClienteId(Long clienteId);

    List<Boleta> obtenerTodasLasBoletas();

    void eliminarBoleta(Long id);
}
