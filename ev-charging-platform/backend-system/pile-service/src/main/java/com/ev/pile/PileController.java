package com.ev.pile;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/piles")
public class PileController {

    @Autowired
    private PileRepository pileRepository;

    @GetMapping
    public List<Pile> listPiles() {
        return pileRepository.findAll();
    }

    @GetMapping("/stats")
    public PileStats getStats() {
        long count = pileRepository.count();
        // Mocking energy and station count for now as they require more complex logic
        return new PileStats((int) count, 9384.5, 12);
    }

    @Data
    @AllArgsConstructor
    @NoArgsConstructor
    static class PileStats {
        private int totalPiles;
        private double todayEnergy;
        private int totalStations;
    }
}
