package com.example.bookmyshowbe.repository;

import com.example.bookmyshowbe.entity.Show;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.time.LocalDateTime;
import java.util.List;

public interface ShowRepository extends JpaRepository <Show ,Long>{

    boolean existsByMovieIdAndTheaterIdAndStartsAt(Long movieId, Long TheaterId, LocalDateTime startAt);

    @Query("select s from Show s join fetch s.movie m join fetch s.theater t "+
            "where s.active = true and m.isActive = true and t.city = :city "+
            "and s.startsAt >= :from and s.startsAt < :to order by s.startsAt")
        List<Show> findActiveShows(String city , LocalDateTime from , LocalDateTime to);


}
