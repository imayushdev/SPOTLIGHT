package com.example.bookmyshowbe.repository;

import com.example.bookmyshowbe.entity.Theater;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TheaterRepository extends JpaRepository <Theater,Long> {

    List<Theater>  findByCityIgnoreCaseOrderByName(String city);


    Optional<Theater> findByNameAndCity(String name , String city);
}
