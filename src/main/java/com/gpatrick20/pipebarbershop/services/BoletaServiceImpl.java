package com.gpatrick20.pipebarbershop.services;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.gpatrick20.pipebarbershop.entities.Boleta;
import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.entities.DetalleBoleta;
import com.gpatrick20.pipebarbershop.entities.Producto;
import com.gpatrick20.pipebarbershop.repositories.BoletaRepo;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;
import com.gpatrick20.pipebarbershop.repositories.DetalleBoletaRepo;
import com.gpatrick20.pipebarbershop.repositories.ProductoRepo;

@Service
public class BoletaServiceImpl implements BoletaService {

    @Autowired
    private BoletaRepo boletaRepo;

    @Autowired
    private DetalleBoletaRepo detalleBoletaRepo;

    @Autowired
    private ClienteRepo clienteRepo;

    @Autowired
    private ProductoRepo productoRepo;

    @Override
    @Transactional
    public Boleta crearBoleta(Map<String, Object> request) {
        try {
            Object clienteIdObj = request.get("clienteId");
            if (clienteIdObj == null) {
                throw new RuntimeException("clienteId no puede ser nulo");
            }
            Long clienteId = ((Number) clienteIdObj).longValue();
            
            Cliente cliente = clienteRepo.findById(clienteId)
                    .orElseThrow(() -> new RuntimeException("Cliente no encontrado con ID: " + clienteId));

            String numeroBoleta = generarNumeroBoleta();

            Boleta boleta = new Boleta();
            boleta.setNumeroBoleta(numeroBoleta);
            boleta.setCliente(cliente);
            boleta.setFecha(LocalDateTime.now());
            
            Object subtotalObj = request.get("subtotal");
            Object ivaObj = request.get("iva");
            Object totalObj = request.get("total");
            
            if (subtotalObj == null || ivaObj == null || totalObj == null) {
                throw new RuntimeException("Los campos subtotal, iva y total son requeridos");
            }
            
            boleta.setSubtotal(((Number) subtotalObj).doubleValue());
            boleta.setIva(((Number) ivaObj).doubleValue());
            boleta.setTotal(((Number) totalObj).doubleValue());
            boleta.setEstado("COMPLETADA");

            Boleta boletaGuardada = boletaRepo.save(boleta);

            Object itemsObj = request.get("items");
            if (itemsObj == null) {
                throw new RuntimeException("items es requerido");
            }
            
            @SuppressWarnings("unchecked")
            List<Map<String, Object>> items = (List<Map<String, Object>>) itemsObj;
            
            if (items == null || items.isEmpty()) {
                throw new RuntimeException("items no puede estar vacío");
            }
            
            for (Map<String, Object> item : items) {
                DetalleBoleta detalle = new DetalleBoleta();
                detalle.setBoleta(boletaGuardada);

                Object productoIdObj = item.get("productoId");
                Object cantidadObj = item.get("cantidad");
                Object precioObj = item.get("precio");
                
                if (productoIdObj == null || cantidadObj == null || precioObj == null) {
                    throw new RuntimeException("Cada item debe tener productoId, cantidad y precio");
                }
                
                Long productoId = ((Number) productoIdObj).longValue();
                Producto producto = productoRepo.findById(productoId)
                        .orElseThrow(() -> new RuntimeException("Producto no encontrado: " + productoId));

                Integer cantidad = ((Number) cantidadObj).intValue();
                Double precio = ((Number) precioObj).doubleValue();

                detalle.setProducto(producto);
                detalle.setNombreProducto(producto.getNombre()); 
                detalle.setCantidad(cantidad);
                detalle.setPrecioUnitario(precio);
                detalle.setSubtotal(precio * cantidad);

                detalleBoletaRepo.save(detalle);
                
                if (producto.getStock() != null) {
                    int nuevoStock = producto.getStock() - cantidad;
                    if (nuevoStock < 0) {
                        throw new RuntimeException("Stock insuficiente para el producto: " + producto.getNombre());
                    }
                    producto.setStock(nuevoStock);
                    productoRepo.save(producto);
                }
            }

            Boleta boletaConDetalles = boletaRepo.findById(boletaGuardada.getId())
                    .orElseThrow(() -> new RuntimeException("Error al recargar la boleta"));
            
            return boletaConDetalles;
        } catch (Exception e) {
            System.err.println("Error en crearBoleta: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Error al crear boleta: " + e.getMessage(), e);
        }
    }

    @Override
    public Boleta obtenerBoletaPorId(Long id) {
        return boletaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Boleta no encontrada"));
    }

    @Override
    public List<Boleta> obtenerBoletasPorClienteId(Long clienteId) {
        return boletaRepo.findByClienteId(clienteId);
    }

    @Override
    public List<Boleta> obtenerTodasLasBoletas() {
        return (List<Boleta>) boletaRepo.findAll();
    }

    @Override
    @Transactional
    public void eliminarBoleta(Long id) {
        Boleta boleta = boletaRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Boleta no encontrada"));
        boletaRepo.delete(boleta);
    }


    private String generarNumeroBoleta() {
        String fecha = LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyyy"));
        

        Optional<Boleta> lastBoleta = boletaRepo.findLastBoleta();
        
        long nextNumber = 1;
        if (lastBoleta.isPresent()) {
            String lastNumeroBoleta = lastBoleta.get().getNumeroBoleta();
            String[] parts = lastNumeroBoleta.split("_");
            if (parts.length > 0) {
                try {
                    nextNumber = Long.parseLong(parts[parts.length - 1]) + 1;
                } catch (NumberFormatException e) {
                    nextNumber = 1;
                }
            }
        }
        
        return String.format("BOL_%s_%05d", fecha, nextNumber);
    }
}
