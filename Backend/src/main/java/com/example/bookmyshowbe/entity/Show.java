package com.example.bookmyshowbe.entity;

import jakarta.persistence.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name="shows")
public class Show {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id ;
     @ManyToOne(fetch = FetchType.LAZY,optional = false)
    private Movie movie;

     @ManyToOne(fetch = FetchType.LAZY,optional = false)
    private Theater theater;

    private LocalDateTime startsAt;

    private LocalDateTime endsAt;

    private BigDecimal ticketPrice;

    private int TotalSeats;



    private int availableSeats;

    private boolean active = true;

    @Version
    private long version;


    public void reserve(int seats)
    {
        if(seats<=0 || seats > availableSeats)
        {
            throw new IllegalArgumentException("Not enough Seat Available");
        }

        availableSeats-=seats;
    }

    public void release(int seats)
    {
        availableSeats=availableSeats+seats;
    }

    public Show() {

    }


    public Show( int totalSeats, LocalDateTime endsAt, BigDecimal ticketPrice, LocalDateTime startsAt, Theater theater, Movie movie) {
        this.availableSeats = totalSeats;
        TotalSeats = totalSeats;
        this.endsAt = endsAt;
        this.ticketPrice=ticketPrice;
        this.startsAt = startsAt;
        this.theater = theater;
        this.movie = movie;
    }


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public Movie getMovie() {
        return movie;
    }

    public void setMovie(Movie movie) {
        this.movie = movie;
    }

    public Theater getTheater() {
        return theater;
    }

    public void setTheater(Theater theater) {
        this.theater = theater;
    }

    public LocalDateTime getStartsAt() {
        return startsAt;
    }

    public void setStartsAt(LocalDateTime startsAt) {
        this.startsAt = startsAt;
    }

    public LocalDateTime getEndsAt() {
        return endsAt;
    }

    public void setEndsAt(LocalDateTime endsAt) {
        this.endsAt = endsAt;
    }

    public int getTotalSeats() {
        return TotalSeats;
    }

    public void setTotalSeats(int totalSeats) {
        TotalSeats = totalSeats;
    }

    public int getAvailableSeats() {
        return availableSeats;
    }

    public void setAvailableSeats(int availableSeats) {
        this.availableSeats = availableSeats;
    }

    public BigDecimal getTicketPrice() {
        return ticketPrice;
    }

    public void setTicketPrice(BigDecimal ticketPrice) {
        this.ticketPrice = ticketPrice;
    }

    public boolean isActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    public long getVersion() {
        return version;
    }

    public void setVersion(long version) {
        this.version = version;
    }
}
