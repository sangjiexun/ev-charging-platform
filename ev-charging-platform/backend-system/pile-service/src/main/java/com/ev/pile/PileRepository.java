package com.ev.pile;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PileRepository extends JpaRepository<Pile, String> {
}
