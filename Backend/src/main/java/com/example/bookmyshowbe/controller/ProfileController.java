package com.example.bookmyshowbe.controller;

import com.example.bookmyshowbe.Service.BookingService;
import com.example.bookmyshowbe.Service.ProfileService;
import com.example.bookmyshowbe.dto.AuthResponse;
import com.example.bookmyshowbe.dto.BookingResponse;
import com.example.bookmyshowbe.dto.CreateProfileRequest;
import com.example.bookmyshowbe.dto.LoginRequest;
import com.example.bookmyshowbe.dto.ProfileResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/profiles")
public class ProfileController {
    private final BookingService bookingService;
    private final ProfileService profileService;

    public ProfileController(BookingService bookingService, ProfileService profileService) {
        this.bookingService = bookingService;
        this.profileService = profileService;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProfileResponse create (@Valid @RequestBody CreateProfileRequest request){
        return profileService.create(request);

    }
    @GetMapping("/login")
    public ProfileResponse login(@RequestParam String identifier){
        return profileService.login(identifier);
    }

    @GetMapping("/{profileId}/bookings")
    public List<BookingResponse> bookings(@PathVariable long profileId)
    {
        return bookingService.findByProfileId(profileId);
    }

    // ==================== NEW JWT LOGIN ENDPOINT ====================

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest request) {
        return profileService.login(request);
    }
}
