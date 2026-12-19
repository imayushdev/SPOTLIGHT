package com.example.bookmyshowbe.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;

@Entity
@Table(name = "customers",uniqueConstraints ={ @UniqueConstraint(name = "uk_phoneNo", columnNames = "phone_no"),
                                           @UniqueConstraint(name = "uk_email" ,columnNames = "email") })
public class Customer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id ;

    private String name;

    @Column(nullable = false,length = 200)
    @Email
    private String email;

    @Column(nullable = false,length = 20)
    private String phoneNo;
    @Enumerated(EnumType.STRING)
    private Role role;

    @Column(nullable = false)
    private String password;

    public Customer() {
    }

    public Customer( String name, String email, String phoneNo) {

        this.name = name;
        this.email = email;
        this.phoneNo = phoneNo;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhoneNo() {
        return phoneNo;
    }

    public void setPhoneNo(String phoneNo) {
        this.phoneNo = phoneNo;
    }
}
