package com.example.bookmyshowbe.Service;

public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException (String message ){
        super(message);
    }

}
