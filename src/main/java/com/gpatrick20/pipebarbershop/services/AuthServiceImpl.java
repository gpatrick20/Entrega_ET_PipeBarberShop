package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.entities.Rol;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthServiceImpl implements AuthService {

    private final ClienteRepo clienteRepository;
    private final BCryptPasswordEncoder passwordEncoder;

    public AuthServiceImpl(ClienteRepo clienteRepository, BCryptPasswordEncoder passwordEncoder) {
        this.clienteRepository = clienteRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public Cliente registrar(Cliente cliente) {

        if (clienteRepository.findByCorreo(cliente.getCorreo()).isPresent()) {
            throw new RuntimeException("El correo ya está registrado");
        }

        cliente.setContrasenna(passwordEncoder.encode(cliente.getContrasenna()));

        cliente.setRol(Rol.USER);

        return clienteRepository.save(cliente);
    }

    @Override
    public Cliente registrarAdmin(Cliente cliente) {
        if (clienteRepository.findByCorreo(cliente.getCorreo()).isPresent()) {
            throw new RuntimeException("El correo ya está registrado");
        }

        cliente.setContrasenna(passwordEncoder.encode(cliente.getContrasenna()));

        cliente.setRol(Rol.ADMIN);

        return clienteRepository.save(cliente);
    }

    @Override
    public Cliente obtenerClientePorCorreo(String correo) {
        return clienteRepository.findByCorreo(correo)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado: " + correo));
    }
}

