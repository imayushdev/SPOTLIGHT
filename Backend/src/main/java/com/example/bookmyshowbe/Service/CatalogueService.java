package com.example.bookmyshowbe.Service;

import com.example.bookmyshowbe.dto.MovieResponse;
import com.example.bookmyshowbe.dto.ShowResponse;
import com.example.bookmyshowbe.dto.TheaterResponse;
import com.example.bookmyshowbe.repository.MovieRepository;
import com.example.bookmyshowbe.repository.ShowRepository;
import com.example.bookmyshowbe.repository.ShowSeatRepository;
import com.example.bookmyshowbe.repository.TheaterRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
@Service
public class CatalogueService {

    private final MovieRepository movieRepository;
    private final TheaterRepository theaterRepository;
    private final ShowRepository showRepository;
    private final ShowSeatRepository showSeatRepository;

    public CatalogueService(MovieRepository movieRepository, TheaterRepository theaterRepository, ShowRepository showRepository, ShowSeatRepository showSeatRepository) {
        this.movieRepository = movieRepository;
        this.theaterRepository = theaterRepository;
        this.showRepository = showRepository;
        this.showSeatRepository = showSeatRepository;
    }

    public List<MovieResponse> movies(){
        return movieRepository.findByActiveTrueOrderByTitle().stream().map(MovieResponse::from).toList();
    }

    public List<TheaterResponse> theatres(String city)
    {
        return theaterRepository.findByCityIgnoreCaseOrderByName(city).stream().map(TheaterResponse::from).toList();
    }

    public List<ShowResponse> shows(String city, LocalDate date)
    {
        LocalDateTime from=date.atStartOfDay();
        return showRepository.findActiveShows(city,from,from.plusDays(1)).stream()
                .map(show -> ShowResponse.from(show,showSeatRepository.findAvailableLabels(show.getId()))).toList();
    }

}
