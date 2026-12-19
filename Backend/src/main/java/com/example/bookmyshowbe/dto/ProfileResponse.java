package com.example.bookmyshowbe.dto;

import com.example.bookmyshowbe.entity.Customer;

public record ProfileResponse(long id , String name , String eMail, String phoneNo)
{
    public static ProfileResponse from (Customer customer){
        return  new ProfileResponse(customer.getId(),
                customer.getName(), customer.getEmail(),
                customer.getPhoneNo());


    }



}
