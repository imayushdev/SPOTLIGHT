package com.example.bookmyshowbe.repository;

import com.example.bookmyshowbe.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface BookingRepository extends JpaRepository<Booking , Long>{

    List<Booking> findByCustomerPhoneOrderByBookedAtDesc(String CustomerPhone);

    Optional<Booking> findByIdAndCustomerPhone(Long id , String PhoneNo);

    List<Booking> findByCustomerIdOrderByBookedAtDesc(Long CustomerId);

    Optional<Booking> findByIdAndCustomerId(Long id, Long CustomerId);
}
