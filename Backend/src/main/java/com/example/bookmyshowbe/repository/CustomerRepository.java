package com.example.bookmyshowbe.repository;

import com.example.bookmyshowbe.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer,Long> {


    boolean existsByEmail(String eMail);

    boolean existsByPhoneNo(String phoneNo);


    Optional<Customer> findByEmail(String eMail);


    Optional<Customer>findByPhoneNo(String PhoneNo);
}
