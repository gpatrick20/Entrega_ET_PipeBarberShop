package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Cliente;

public interface AuthService {
    Cliente registrar(Cliente cliente);
    Cliente registrarAdmin(Cliente cliente);
    Cliente obtenerClientePorCorreo(String correo);
}

