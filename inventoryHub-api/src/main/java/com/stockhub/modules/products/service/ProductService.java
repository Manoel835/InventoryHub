package com.stockhub.modules.products.service;

import com.stockhub.common.exception.BusinessException;
import com.stockhub.common.exception.ResourceNotFoundException;
import com.stockhub.modules.categories.entity.Category;
import com.stockhub.modules.categories.service.CategoryService;
import com.stockhub.modules.inventory.service.InventoryService;
import com.stockhub.modules.movements.repository.StockMovementRepository;
import com.stockhub.modules.products.dto.ProductRequestDTO;
import com.stockhub.modules.products.dto.ProductResponseDTO;
import com.stockhub.modules.products.entity.Product;
import com.stockhub.modules.products.mapper.ProductMapper;
import com.stockhub.modules.products.repository.ProductRepository;
import com.stockhub.modules.suppliers.entity.Supplier;
import com.stockhub.modules.suppliers.service.SupplierService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductService {

    private final ProductRepository productRepository;
    private final ProductMapper productMapper;
    private final CategoryService categoryService;
    private final SupplierService supplierService;
    private final InventoryService inventoryService;
    private final StockMovementRepository stockMovementRepository;

    public List<ProductResponseDTO> findAll() {
        return productRepository.findAll().stream().map(productMapper::toResponseDTO).toList();
    }

    public ProductResponseDTO findById(Long id) {
        return productMapper.toResponseDTO(getOrThrow(id));
    }

    public Product findEntityById(Long id) {
        return getOrThrow(id);
    }

    @Transactional
    public ProductResponseDTO create(ProductRequestDTO request) {
        if (productRepository.existsBySku(request.sku())) {
            throw new BusinessException("Product SKU already exists: " + request.sku());
        }
        Category category = categoryService.findEntityById(request.categoryId());
        Supplier supplier = supplierService.findEntityById(request.supplierId());

        Product product = productRepository.save(productMapper.toEntity(request, category, supplier));
        inventoryService.createForProduct(product);
        return productMapper.toResponseDTO(product);
    }

    @Transactional
    public ProductResponseDTO update(Long id, ProductRequestDTO request) {
        Product product = getOrThrow(id);
        Category category = categoryService.findEntityById(request.categoryId());
        Supplier supplier = supplierService.findEntityById(request.supplierId());
        productMapper.updateEntity(product, request, category, supplier);
        return productMapper.toResponseDTO(productRepository.save(product));
    }

    @Transactional
    public void delete(Long id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found: " + id);
        }
        if (stockMovementRepository.existsByProductId(id)) {
            throw new BusinessException("Cannot delete a product with existing stock movements: " + id);
        }
        inventoryService.deleteForProduct(id);
        productRepository.deleteById(id);
    }

    private Product getOrThrow(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found: " + id));
    }
}
