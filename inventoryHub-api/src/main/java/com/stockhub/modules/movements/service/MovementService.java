package com.stockhub.modules.movements.service;

import com.stockhub.modules.auth.service.CurrentUserService;
import com.stockhub.modules.inventory.service.InventoryService;
import com.stockhub.modules.movements.dto.MovementRequestDTO;
import com.stockhub.modules.movements.dto.MovementResponseDTO;
import com.stockhub.modules.movements.entity.StockMovement;
import com.stockhub.modules.movements.mapper.MovementMapper;
import com.stockhub.modules.movements.repository.StockMovementRepository;
import com.stockhub.modules.products.entity.Product;
import com.stockhub.modules.products.service.ProductService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class MovementService {

    private final StockMovementRepository stockMovementRepository;
    private final MovementMapper movementMapper;
    private final ProductService productService;
    private final InventoryService inventoryService;
    private final CurrentUserService currentUserService;

    public Page<MovementResponseDTO> findAll(Pageable pageable) {
        return stockMovementRepository.findAll(withDefaultSort(pageable)).map(movementMapper::toResponseDTO);
    }

    public Page<MovementResponseDTO> findByProduct(Long productId, Pageable pageable) {
        return stockMovementRepository.findByProductId(productId, withDefaultSort(pageable)).map(movementMapper::toResponseDTO);
    }

    private Pageable withDefaultSort(Pageable pageable) {
        if (pageable.getSort().isSorted()) {
            return pageable;
        }
        return PageRequest.of(pageable.getPageNumber(), pageable.getPageSize(), Sort.by(Sort.Direction.DESC, "createdAt"));
    }

    @Transactional
    public MovementResponseDTO register(MovementRequestDTO request) {
        Product product = productService.findEntityById(request.productId());

        switch (request.type()) {
            case ENTRADA, AJUSTE -> inventoryService.increase(product.getId(), request.quantity());
            case SAIDA -> inventoryService.decrease(product.getId(), request.quantity());
        }

        StockMovement movement = StockMovement.builder()
                .product(product)
                .type(request.type())
                .quantity(request.quantity())
                .reason(request.reason())
                .createdBy(currentUserService.getCurrentUser())
                .build();

        return movementMapper.toResponseDTO(stockMovementRepository.save(movement));
    }
}
