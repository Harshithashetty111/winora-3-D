package com.winora.controller;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class SpaForwardController {

    @GetMapping({
        "/products",
        "/about",
        "/projects",
        "/contact",
        "/products.html",
        "/about.html",
        "/projects.html",
        "/contact.html"
    })
    public String forwardToSpa() {
        return "forward:/index.html";
    }
}
