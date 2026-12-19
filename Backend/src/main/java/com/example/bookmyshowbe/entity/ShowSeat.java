package com.example.bookmyshowbe.entity;

import jakarta.persistence.*;

@Entity                                                        //Act as Candidate Key
@Table(name="show_seats",uniqueConstraints = @UniqueConstraint(name ="uk_show_seat" , columnNames = {"show_id","seatLabel"}))
public class ShowSeat {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY,optional =false)
    private Show show;

    private boolean reserve;

    private String seatLabel;

    public ShowSeat(){

    }

    public ShowSeat(Show show, String seatLabel) {
        this.show = show;
        this.seatLabel = seatLabel;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSeatLabel() {
        return seatLabel;
    }

    public boolean isReserve(){
        return reserve;
    }
    public void reserve(){
        reserve=true;
    }

    public void release(){
        reserve=false;
    }
}
