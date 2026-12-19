package com.example.bookmyshowbe.controller;

import com.example.bookmyshowbe.Service.CatalogueService;
import com.example.bookmyshowbe.dto.TheaterResponse;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;


@RestController
    @RequestMapping("/api/v1/theatres")
    public class TheatreController {

    private final CatalogueService catalogueService;


    public TheatreController(CatalogueService catalogueService) {
        this.catalogueService = catalogueService;
    }
    @GetMapping
    public List<TheaterResponse> theaters(@RequestParam String city )
    {
        return catalogueService.theatres(city);
    }
}
