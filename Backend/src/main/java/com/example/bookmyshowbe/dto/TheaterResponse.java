package com.example.bookmyshowbe.dto;

import com.example.bookmyshowbe.entity.Theater;

public record TheaterResponse(long id , String name , String City , String address) {
    public static TheaterResponse from (Theater theater){
        return new TheaterResponse(theater.getId(), theater.getName(), theater.getCity(), theater.getAddress());

    }
}
