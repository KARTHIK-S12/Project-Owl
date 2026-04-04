package com.owlmedia.owlcharge.controller;

import com.owlmedia.owlcharge.model.Charger;
import com.owlmedia.owlcharge.repository.ChargerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

/**
 * ChargerController — CRUD APIs for charging stations
 */
@RestController
@RequestMapping("/api/chargers")
@CrossOrigin(origins = "*")
public class ChargerController {

    @Autowired
    private ChargerRepository chargerRepository;

    // GET /api/chargers — all active chargers
    @GetMapping
    public List<Charger> getAllChargers() {
        return chargerRepository.findByActiveTrue();
    }

    // GET /api/chargers/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Charger> getCharger(@PathVariable Long id) {
        return chargerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/chargers/search?location=Mumbai
    @GetMapping("/search")
    public List<Charger> searchByLocation(@RequestParam(required = false) String location,
                                           @RequestParam(required = false) String type) {
        if (location != null && !location.isEmpty()) {
            return chargerRepository.findByLocationContainingIgnoreCaseAndActiveTrue(location);
        }
        if (type != null && !type.isEmpty()) {
            return chargerRepository.findByChargerTypeContainingIgnoreCaseAndActiveTrue(type);
        }
        return chargerRepository.findByActiveTrue();
    }

    // GET /api/chargers/owner/{ownerId}
    @GetMapping("/owner/{ownerId}")
    public List<Charger> getOwnerChargers(@PathVariable Long ownerId) {
        return chargerRepository.findByOwnerId(ownerId);
    }

    // POST /api/chargers — add new charger
    @PostMapping
    public ResponseEntity<Charger> addCharger(@RequestBody Charger charger) {
        charger.setActive(true);
        Charger saved = chargerRepository.save(charger);
        return ResponseEntity.ok(saved);
    }

    // PUT /api/chargers/{id} — update charger
    @PutMapping("/{id}")
    public ResponseEntity<Charger> updateCharger(@PathVariable Long id,
                                                   @RequestBody Charger updated) {
        return chargerRepository.findById(id).map(charger -> {
            charger.setLocation(updated.getLocation());
            charger.setPricePerHour(updated.getPricePerHour());
            charger.setChargerType(updated.getChargerType());
            charger.setAvailability(updated.getAvailability());
            charger.setNotes(updated.getNotes());
            return ResponseEntity.ok(chargerRepository.save(charger));
        }).orElse(ResponseEntity.notFound().build());
    }

    // DELETE /api/chargers/{id} — soft delete
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteCharger(@PathVariable Long id) {
        return chargerRepository.findById(id).map(charger -> {
            charger.setActive(false);
            chargerRepository.save(charger);
            return ResponseEntity.ok("Charger removed.");
        }).orElse(ResponseEntity.notFound().build());
    }
}
