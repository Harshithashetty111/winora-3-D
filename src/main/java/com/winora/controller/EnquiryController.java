
package com.winora.controller;

import com.winora.entity.Enquiry;
import com.winora.repository.EnquiryRepository;
import com.winora.service.EmailService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private final EnquiryRepository enquiryRepository;
    private final EmailService emailService;

    public EnquiryController(
            EnquiryRepository enquiryRepository,
            EmailService emailService) {

        this.enquiryRepository = enquiryRepository;
        this.emailService = emailService;
    }

    @PostMapping
    public ResponseEntity<Enquiry> saveEnquiry(
            @RequestBody Enquiry enquiry) {

        // 1. Save enquiry into MySQL
        Enquiry savedEnquiry = enquiryRepository.save(enquiry);

        // 2. Send email notification
        try {
            emailService.sendEnquiryNotification(
                    savedEnquiry.getName(),
                    savedEnquiry.getEmail(),
                    savedEnquiry.getPhone(),
                    savedEnquiry.getProduct(),
                    savedEnquiry.getDetails());
        } catch (Exception e) {
            System.err.println("Email notification failed: " + e.getMessage());
        }

        // 3. Return successful response
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedEnquiry);
    }
}
