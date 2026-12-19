package com.example.bookmyshowbe.dto;

public record AuthResponse( String token,
                            long expiresInSeconds,
                            ProfileResponse profile) {
}
