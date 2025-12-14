package com.gpatrick20.pipebarbershop.services;

import com.gpatrick20.pipebarbershop.entities.Cliente;
import com.gpatrick20.pipebarbershop.entities.Rol;
import com.gpatrick20.pipebarbershop.repositories.ClienteRepo;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;

import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceImplTest {

    @Mock
    private ClienteRepo clienteRepository;

    @Mock
    private BCryptPasswordEncoder passwordEncoder;

    @InjectMocks
    private AuthServiceImpl authService;

    @Test
    void testRegistrarExitoso() {

        Cliente cliente = new Cliente();
        cliente.setNombre("Juan");
        cliente.setCorreo("juan@test.com");
        cliente.setContrasenna("1234");

        // Simular que el correo NO existe
        when(clienteRepository.findByCorreo("juan@test.com"))
                .thenReturn(Optional.empty());

        // Simular encriptación
        when(passwordEncoder.encode("1234")).thenReturn("ENC_1234");

        // Simular save
        when(clienteRepository.save(any(Cliente.class)))
                .thenAnswer(i -> i.getArgument(0));

        Cliente result = authService.registrar(cliente);

        assertNotNull(result);
        assertEquals("Juan", result.getNombre());
        assertEquals("ENC_1234", result.getContrasenna());
        assertEquals(Rol.USER, result.getRol());

        verify(clienteRepository).save(any(Cliente.class));
    }

    @Test
    void testRegistrarCorreoDuplicado() {

        Cliente cliente = new Cliente();
        cliente.setCorreo("juan@test.com");

        // Simular correo ya existente
        when(clienteRepository.findByCorreo("juan@test.com"))
                .thenReturn(Optional.of(cliente));

        assertThrows(RuntimeException.class, () -> authService.registrar(cliente));

        verify(clienteRepository, never()).save(any());
    }
}

