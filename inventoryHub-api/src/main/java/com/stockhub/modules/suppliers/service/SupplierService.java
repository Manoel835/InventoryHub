package com.stockhub.modules.suppliers.service;

import com.stockhub.common.exception.BusinessException;
import com.stockhub.common.exception.ResourceNotFoundException;
import com.stockhub.modules.suppliers.dto.SupplierRequestDTO;
import com.stockhub.modules.suppliers.dto.SupplierResponseDTO;
import com.stockhub.modules.suppliers.entity.Supplier;
import com.stockhub.modules.suppliers.mapper.SupplierMapper;
import com.stockhub.modules.suppliers.repository.SupplierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class SupplierService {

    private final SupplierRepository supplierRepository;
    private final SupplierMapper supplierMapper;

    public List<SupplierResponseDTO> findAll() {
        return supplierRepository.findAll().stream().map(supplierMapper::toResponseDTO).toList();
    }

    public SupplierResponseDTO findById(Long id) {
        return supplierMapper.toResponseDTO(getOrThrow(id));
    }

    public Supplier findEntityById(Long id) {
        return getOrThrow(id);
    }

    @Transactional
    public SupplierResponseDTO create(SupplierRequestDTO request) {
        if (supplierRepository.existsByDocument(request.document())) {
            throw new BusinessException("Supplier already exists for document: " + request.document());
        }
        return supplierMapper.toResponseDTO(supplierRepository.save(supplierMapper.toEntity(request)));
    }

    @Transactional
    public SupplierResponseDTO update(Long id, SupplierRequestDTO request) {
        Supplier supplier = getOrThrow(id);
        supplierMapper.updateEntity(supplier, request);
        return supplierMapper.toResponseDTO(supplierRepository.save(supplier));
    }

    @Transactional
    public void delete(Long id) {
        if (!supplierRepository.existsById(id)) {
            throw new ResourceNotFoundException("Supplier not found: " + id);
        }
        supplierRepository.deleteById(id);
    }

    private Supplier getOrThrow(Long id) {
        return supplierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found: " + id));
    }
}
