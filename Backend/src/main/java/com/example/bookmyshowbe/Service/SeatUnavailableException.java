package com.example.bookmyshowbe.Service;

public class SeatUnavailableException extends RuntimeException {
    public SeatUnavailableException(String message ){
        super(message);
    }

}
