package com.owlmedia.owlcharge;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * OWL Media Charge — EV Charging Platform
 * Main Spring Boot Application Entry Point
 */
@SpringBootApplication
public class OwlChargeApplication {

    public static void main(String[] args) {
        SpringApplication.run(OwlChargeApplication.class, args);
        System.out.println("====================================");
        System.out.println("  ⚡ OWL Charge Backend Running!  ");
        System.out.println("  API: http://localhost:8080/api   ");
        System.out.println("====================================");
    }
}
