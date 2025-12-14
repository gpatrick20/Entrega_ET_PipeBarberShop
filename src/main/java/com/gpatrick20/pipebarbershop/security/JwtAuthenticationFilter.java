package com.gpatrick20.pipebarbershop.security;

import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.lang.NonNull;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.ArrayList;
import java.util.Collection;
import java.util.List;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    private final JwtUtils jwtUtils;
    private final UserDetailsService userDetailsService;

    public JwtAuthenticationFilter(JwtUtils jwtUtils, UserDetailsService userDetailsService) {
        this.jwtUtils = jwtUtils;
        this.userDetailsService = userDetailsService;
    }

    @Override
    protected void doFilterInternal(
            @NonNull HttpServletRequest request,
            @NonNull HttpServletResponse response,
            @NonNull FilterChain filterChain) throws ServletException, IOException {

        String requestURI = request.getRequestURI();
        String method = request.getMethod();
        System.out.println("🔐 [JWT Filter] " + method + " " + requestURI);

        try {
            final String authHeader = request.getHeader("Authorization");
            final String jwt;
            final String username;

            if (authHeader == null || !authHeader.startsWith("Bearer ")) {
                System.out.println("  ➜ Sin token");
                filterChain.doFilter(request, response);
                return;
            }

            jwt = authHeader.substring(7);
            System.out.println("  ➜ Token encontrado: " + jwt.substring(0, Math.min(20, jwt.length())) + "...");

            if (!jwtUtils.validateToken(jwt)) {
                System.out.println("Token inválido o expirado");
                filterChain.doFilter(request, response);
                return;
            }

            username = jwtUtils.getUsernameFromToken(jwt);
            System.out.println("Token válido. Usuario: " + username);

            if (username != null && SecurityContextHolder.getContext().getAuthentication() == null) {
                UserDetails userDetails = userDetailsService.loadUserByUsername(username);
                System.out.println("Usuario cargado: " + userDetails.getUsername());
                
                Collection<GrantedAuthority> authorities = new ArrayList<>(userDetails.getAuthorities());
                
                try {
                    Claims claims = jwtUtils.getAllClaimsFromToken(jwt);
                    @SuppressWarnings("unchecked")
                    List<String> tokenAuthorities = (List<String>) claims.get("authorities");
                    
                    if (tokenAuthorities != null && !tokenAuthorities.isEmpty()) {
                        System.out.println("Autoridades del JWT: " + tokenAuthorities);
                        authorities.clear();
                        for (String auth : tokenAuthorities) {
                            authorities.add(new SimpleGrantedAuthority(auth));
                        }
                    }
                } catch (Exception e) {
                    System.out.println("No se pudieron extraer autoridades del JWT: " + e.getMessage());
                }
                
                System.out.println("Authorities finales: " + authorities);

                UsernamePasswordAuthenticationToken authToken =
                        new UsernamePasswordAuthenticationToken(
                                userDetails,
                                null,
                                authorities);

                authToken.setDetails(
                        new WebAuthenticationDetailsSource().buildDetails(request));

                SecurityContextHolder.getContext().setAuthentication(authToken);
                System.out.println("Autenticación establecida con authorities: " + authToken.getAuthorities());
            }

            filterChain.doFilter(request, response);
        } catch (Exception e) {
            System.err.println("Error: " + e.getMessage());
            filterChain.doFilter(request, response);
        }
    }
}

