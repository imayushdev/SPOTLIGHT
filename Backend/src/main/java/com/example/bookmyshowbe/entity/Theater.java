package com.example.bookmyshowbe.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "Theaters")
public class Theater {

    //Entities
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id ;

    private String name;

    private String city;

    private String address;

    //Constructors

    public Theater() {

    }


    public Theater(String name , String city, String address) {
        this.city = city;
        this.address = address;
        this.name = name;
    }

    //Getter And Setter


    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }
}
