package com.example.bookmyshowbe.controller;


import com.example.bookmyshowbe.Service.ResourceNotFoundException;
import com.example.bookmyshowbe.Service.SeatUnavailableException;
import com.example.bookmyshowbe.dto.ApiError;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.Instant;

//making this class global Exception Handler

@RestControllerAdvice
public class ApiExceptionHandler {
    @ExceptionHandler(ResourceNotFoundException.class)
    ResponseEntity<ApiError>notFound(ResourceNotFoundException exception, HttpServletRequest request)
    {
       return error(HttpStatus.NOT_FOUND, exception.getMessage(), request);
    }

    @ExceptionHandler({SeatUnavailableException.class,IllegalArgumentException.class})

    ResponseEntity<ApiError> Conflict(RuntimeException exception,HttpServletRequest request){
        return error(HttpStatus.CONFLICT,exception.getMessage(),request);
    }

@ExceptionHandler({MethodArgumentNotValidException.class, ConstraintViolationException.class})
    ResponseEntity<ApiError> Validation(RuntimeException exception,HttpServletRequest request){
        return error(HttpStatus.BAD_REQUEST,"Request Validation Failed!",request);
    }


    private ResponseEntity<ApiError>error(HttpStatus status, String msg, HttpServletRequest request)
    {
      return   ResponseEntity.status(status).body(new ApiError(Instant.now(), status.value(), status.getReasonPhrase(),msg,request.getRequestURI()));
    }
//------------------------------------------------------------------
    @ExceptionHandler(org.springframework.security.authentication.BadCredentialsException.class)
    ResponseEntity<ApiError> badCredentials(Exception exception, HttpServletRequest request) {
        return error(HttpStatus.UNAUTHORIZED, "Invalid email or password!", request);
    }

    @ExceptionHandler(org.springframework.security.access.AccessDeniedException.class)
    ResponseEntity<ApiError> accessDenied(Exception exception, HttpServletRequest request) {
        return error(HttpStatus.FORBIDDEN, "You do not have permission to access this resource!", request);
    }


}
