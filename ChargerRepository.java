package com.owlmedia.owlcharge.repository;

import com.owlmedia.owlcharge.model.Charger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ChargerRepository extends JpaRepository<Charger, Long> {
    List<Charger> findByActiveTrue();
    List<Charger> findByOwnerId(Long ownerId);
    List<Charger> findByLocationContainingIgnoreCaseAndActiveTrue(String location);
    List<Charger> findByChargerTypeContainingIgnoreCaseAndActiveTrue(String type);
}
