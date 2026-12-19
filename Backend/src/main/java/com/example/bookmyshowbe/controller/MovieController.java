package com.example.bookmyshowbe.controller;


import com.example.bookmyshowbe.Service.CatalogueService;
import com.example.bookmyshowbe.dto.MovieResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/movies")
public class MovieController {
    private final CatalogueService service;
    public MovieController(CatalogueService service) {
        this.service = service;
    }
@GetMapping
    public List<MovieResponse> movies(){
        return service.movies();
    }



}
