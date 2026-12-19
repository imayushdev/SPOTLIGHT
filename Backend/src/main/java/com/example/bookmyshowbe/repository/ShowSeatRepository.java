package com.example.bookmyshowbe.repository;

import com.example.bookmyshowbe.entity.ShowSeat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ShowSeatRepository extends JpaRepository <ShowSeat,Long>{
    @Query("select s.seatLabel from ShowSeat s where s.show.id = :showId and s.reserve = false order by s.id")
    List<String>findAvailableLabels(@Param("showId")Long ShowId);

    @Query("select s from ShowSeat s where s.show.id = :showId and s.seatLabel in :labels")
    List<ShowSeat> findForUpdate (@Param("showId")Long showId,@Param("labels") List<String> labels);

}
