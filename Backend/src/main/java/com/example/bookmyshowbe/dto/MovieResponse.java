package com.example.bookmyshowbe.dto;

import com.example.bookmyshowbe.entity.Movie;

public record MovieResponse(Long id , String title , String Language , String genre , Integer durationTime,
                            String certificate , String description , String posterUrl , String trailerUrl) {
    public static  MovieResponse from (Movie movie ){
        return  new MovieResponse(movie.getId(), movie.getTitle(), movie.getLanguage(),
                movie.getGenre(), movie.getDurationTime(), movie.getCertificate(),movie.getDescription(),
                movie.getPosterUrl(), movie.getTrailerUrl());
    }
}
