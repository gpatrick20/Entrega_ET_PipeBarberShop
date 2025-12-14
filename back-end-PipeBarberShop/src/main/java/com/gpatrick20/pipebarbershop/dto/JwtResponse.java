package com.gpatrick20.pipebarbershop.dto;

import lombok.Data;

@Data
public class JwtResponse {
    private String token;
    private Long id;
    private String rol;

    public JwtResponse() {
    }

    public JwtResponse(String token, Long id, String rol) {
        this.token = token;
        this.id = id;
        this.rol = rol;
    }

    

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }
}
