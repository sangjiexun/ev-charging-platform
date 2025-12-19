package com.ev.pile;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Entity
@Table(name = "piles")
public class Pile {
    @Id
    private String id;
    private String name;
    private String type;
    private String status;
    private double longitude;
    private double latitude;
}
