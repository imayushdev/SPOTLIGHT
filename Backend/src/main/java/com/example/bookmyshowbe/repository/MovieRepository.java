package com.example.bookmyshowbe.repository;

import com.example.bookmyshowbe.entity.Movie;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface MovieRepository extends JpaRepository <Movie,Long>{

    //List<Movie> findActiveMovies();

    @Query("SELECT m FROM Movie m WHERE m.isActive = TRUE ORDER BY m.Title ASC")
    List<Movie> findByActiveTrueOrderByTitle( );

    Optional<Movie> findByTitle(String Title);


}
