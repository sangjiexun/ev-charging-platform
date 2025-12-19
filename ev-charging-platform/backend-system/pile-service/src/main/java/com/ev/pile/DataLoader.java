package com.ev.pile;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner initDatabase(PileRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                repository.save(new Pile("P001", "Zhongshan Fast Charger 01", "DC Fast", "Available", 121.64, 38.92));
                repository.save(new Pile("P002", "Zhongshan Fast Charger 02", "DC Fast", "Charging", 121.64, 38.92));
                repository.save(new Pile("P003", "Xigang Standard 01", "AC Standard", "Offline", 121.61, 38.91));
                repository.save(new Pile("P004", "Shahekou Supercharger", "Tesla Super", "Available", 121.59, 38.90));
                repository.save(new Pile("P005", "Ganjingzi Hub 01", "DC Fast", "Charging", 121.56, 38.95));
            }
        };
    }
}
