package com.example.bookmyshowbe.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "movies",uniqueConstraints = @UniqueConstraint(name = "uk_movies", columnNames = {"Title"}) )
public class Movie {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private long id;

    private String Title ;

    private String Language;

    private String Genre;

    private String description;

    private Integer DurationTime;

    private String posterUrl;

    private String TrailerUrl;

    private String Certificate;

    boolean isActive;

    public Movie() {

    }

    public Movie(long id,Integer  durationTime, String title, String genre, String posterUrl, String trailerUrl, String certificate,String description) {
        this.id = id;
        this.DurationTime = durationTime;
        Title = title;
        Genre = genre;
        this.posterUrl = posterUrl;
        TrailerUrl = trailerUrl;
        Certificate = certificate;
        this.description=description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getDescription() {
        return description;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getGenre() {
        return Genre;
    }

    public void setGenre(String genre) {
        Genre = genre;
    }

    public String getTitle() {
        return Title;
    }

    public void setTitle(String title) {
        Title = title;
    }

    public Integer getDurationTime() {
        return DurationTime;
    }

    public void setDurationTime(Integer durationTime) {
        DurationTime = durationTime;
    }

    public String getTrailerUrl() {
        return TrailerUrl;
    }

    public void setTrailerUrl(String trailerUrl) {
        TrailerUrl = trailerUrl;
    }

    public String getCertificate() {
        return Certificate;
    }

    public void setCertificate(String certificate) {
        Certificate = certificate;
    }

    public String getPosterUrl() {
        return posterUrl;
    }

    public void setPosterUrl(String posterUrl) {
        this.posterUrl = posterUrl;
    }

    public void setActive(boolean active) {
        isActive = active;
    }


    public boolean isActive() {
        return isActive;
    }

    public String getLanguage() {
        return Language;
    }

    public void setLanguage(String language) {
        Language = language;
    }
}
