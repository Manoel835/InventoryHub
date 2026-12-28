package com.stockhub.modules.suppliers.repository;

import com.stockhub.modules.suppliers.entity.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;

public interface SupplierRepository extends JpaRepository<Supplier, Long> {

    boolean existsByDocument(String document);
}
