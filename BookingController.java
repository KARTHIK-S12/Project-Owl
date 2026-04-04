package com.owlmedia.owlcharge.controller;

import com.owlmedia.owlcharge.model.Booking;
import com.owlmedia.owlcharge.repository.BookingRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * BookingController — APIs for creating and managing bookings
 */
@RestController
@RequestMapping("/api/bookings")
@CrossOrigin(origins = "*")
public class BookingController {

    @Autowired
    private BookingRepository bookingRepository;

    // GET /api/bookings — all bookings
    @GetMapping
    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    // GET /api/bookings/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Booking> getBooking(@PathVariable Long id) {
        return bookingRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/bookings/user/{userId}
    @GetMapping("/user/{userId}")
    public List<Booking> getBookingsByUser(@PathVariable Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    // GET /api/bookings/charger/{chargerId}
    @GetMapping("/charger/{chargerId}")
    public List<Booking> getBookingsByCharger(@PathVariable Long chargerId) {
        return bookingRepository.findByChargerId(chargerId);
    }

    // POST /api/bookings — create a new booking
    @PostMapping
    public ResponseEntity<Booking> createBooking(@RequestBody Booking booking) {
        booking.setStatus("CONFIRMED");
        Booking saved = bookingRepository.save(booking);
        return ResponseEntity.ok(saved);
    }

    // PUT /api/bookings/{id}/status — update booking status
    @PutMapping("/{id}/status")
    public ResponseEntity<Booking> updateStatus(@PathVariable Long id,
                                                  @RequestParam String status) {
        return bookingRepository.findById(id).map(booking -> {
            booking.setStatus(status.toUpperCase());
            return ResponseEntity.ok(bookingRepository.save(booking));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/bookings/{id} — cancel booking
    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelBooking(@PathVariable Long id) {
        return bookingRepository.findById(id).map(booking -> {
            booking.setStatus("CANCELLED");
            bookingRepository.save(booking);
            return ResponseEntity.ok("Booking cancelled.");
        }).orElse(ResponseEntity.notFound().build());
    }
}
