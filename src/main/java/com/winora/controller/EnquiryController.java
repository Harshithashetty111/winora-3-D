
package com.winora.controller;

import com.winora.entity.Enquiry;
import com.winora.repository.EnquiryRepository;
import com.winora.service.EmailService;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/enquiries")
public class EnquiryController {

    private static final Logger logger = LoggerFactory.getLogger(EnquiryController.class);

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

        Enquiry savedEnquiry = enquiryRepository.save(enquiry);

        logger.info("Enquiry saved successfully. ID: {}",
                savedEnquiry.getId());

        try {
            emailService.sendEnquiryNotification(
                    savedEnquiry.getName(),
                    savedEnquiry.getEmail(),
                    savedEnquiry.getPhone(),
                    savedEnquiry.getProduct(),
                    savedEnquiry.getDetails());

            logger.info("Email notification sent successfully.");

        } catch (Exception e) {
            logger.error("Email notification failed for enquiry ID: {}",
                    savedEnquiry.getId(), e);
        }

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(savedEnquiry);
    }
}
