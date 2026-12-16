
package com.winora.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.MailException;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private static final Logger logger = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;

    @Value("${app.mail.recipient}")
    private String recipient;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendEnquiryNotification(
            String name,
            String email,
            String phone,
            String product,
            String details) {

        try {
            SimpleMailMessage message = new SimpleMailMessage();

            message.setTo(recipient);
            message.setSubject("New Customer Enquiry - WINORA");

            message.setText(
                    "A new enquiry has been received.\n\n" +
                            "Customer Name: " + name + "\n" +
                            "Email: " + email + "\n" +
                            "Phone: " + phone + "\n" +
                            "Product: " + product + "\n" +
                            "Message: " + details);

            mailSender.send(message);

            logger.info("WINORA enquiry email sent successfully to {}", recipient);

        } catch (MailException e) {
            logger.error("Failed to send WINORA enquiry email", e);
            throw e;
        }
    }
}
