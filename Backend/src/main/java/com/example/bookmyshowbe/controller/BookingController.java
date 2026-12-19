package com.example.bookmyshowbe.controller;

import com.example.bookmyshowbe.Service.BookingService;
import com.example.bookmyshowbe.dto.BookingResponse;
import com.example.bookmyshowbe.dto.CreateBookingRequest;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/bookings")
public class BookingController {

    final BookingService service;

    public BookingController(BookingService service) {
        this.service = service;
    }
@PostMapping("/shows/{showId}")
@ResponseStatus(HttpStatus.CREATED)
    public BookingResponse book(@PathVariable Long showId, @RequestBody CreateBookingRequest request){
       return service.book(showId,request);
    }


    @PostMapping("/{bookingId}/cancel")
    public BookingResponse Cancel(@PathVariable Long bookingId, @RequestBody Long profileId){
        return service.cancel(bookingId,profileId);
    }

   @GetMapping("/{bookingId}")
    public BookingResponse find(@PathVariable Long bookingId){
        return service.find(bookingId);
}
}
