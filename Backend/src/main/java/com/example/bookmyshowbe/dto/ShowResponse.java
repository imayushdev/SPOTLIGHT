package com.example.bookmyshowbe.dto;

import com.example.bookmyshowbe.entity.Show;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

public record ShowResponse(Long id , MovieResponse movie, TheaterResponse theatre , LocalDateTime StartAt,
                           LocalDateTime endAt, BigDecimal ticketPrice, int totalSeats, int availableSeats,
                           List<String> availableSeatsLabels) {
    public static ShowResponse from(Show show,List<String> availableSeatsLabels) {
        return new
                ShowResponse(show.getId(), MovieResponse.from(show.getMovie()),
                TheaterResponse.from(show.getTheater()), show.getStartsAt(), show.getEndsAt()
                , show.getTicketPrice(), show.getTotalSeats(),show.getAvailableSeats(),availableSeatsLabels);


    }
}
