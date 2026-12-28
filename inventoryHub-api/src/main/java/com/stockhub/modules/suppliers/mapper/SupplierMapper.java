package com.stockhub.modules.suppliers.mapper;

import com.stockhub.modules.suppliers.dto.SupplierRequestDTO;
import com.stockhub.modules.suppliers.dto.SupplierResponseDTO;
import com.stockhub.modules.suppliers.entity.Supplier;
import org.springframework.stereotype.Component;

@Component
public class SupplierMapper {

    public Supplier toEntity(SupplierRequestDTO dto) {
        return Supplier.builder()
                .name(dto.name())
                .document(dto.document())
                .email(dto.email())
                .phone(dto.phone())
                .address(dto.address())
                .active(true)
                .build();
    }

    public void updateEntity(Supplier supplier, SupplierRequestDTO dto) {
        supplier.setName(dto.name());
        supplier.setDocument(dto.document());
        supplier.setEmail(dto.email());
        supplier.setPhone(dto.phone());
        supplier.setAddress(dto.address());
    }

    public SupplierResponseDTO toResponseDTO(Supplier supplier) {
        return new SupplierResponseDTO(
                supplier.getId(),
                supplier.getName(),
                supplier.getDocument(),
                supplier.getEmail(),
                supplier.getPhone(),
                supplier.getAddress(),
                supplier.isActive());
    }
}
