package com.krithi.visitormanagement.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Entity
@Data
@Table(name = "visitor")
public class Visitor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Visitor Name is required")
    private String visitorName;

    @NotBlank(message = "Phone Number is required")
    private String phone;

    @Email(message = "Enter valid email")
    private String email;

    @NotBlank(message = "Purpose is required")
    private String purpose;

    @NotBlank(message = "Person To Meet is required")
    private String personToMeet;

    @NotBlank(message = "Visit Date is required")
    private String visitDate;

    @NotBlank(message = "Check In Time is required")
    private String checkInTime;

    private String checkOutTime;

    @NotBlank(message = "Status is required")
    private String status;
}