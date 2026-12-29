package com.stockhub.modules.categories.service;

import com.stockhub.common.exception.BusinessException;
import com.stockhub.common.exception.ResourceNotFoundException;
import com.stockhub.modules.categories.dto.CategoryRequestDTO;
import com.stockhub.modules.categories.dto.CategoryResponseDTO;
import com.stockhub.modules.categories.entity.Category;
import com.stockhub.modules.categories.mapper.CategoryMapper;
import com.stockhub.modules.categories.repository.CategoryRepository;
import com.stockhub.modules.products.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CategoryService {

    private final CategoryRepository categoryRepository;
    private final CategoryMapper categoryMapper;
    private final ProductRepository productRepository;

    public List<CategoryResponseDTO> findAll() {
        return categoryRepository.findAll().stream().map(categoryMapper::toResponseDTO).toList();
    }

    public CategoryResponseDTO findById(Long id) {
        return categoryMapper.toResponseDTO(getOrThrow(id));
    }

    public Category findEntityById(Long id) {
        return getOrThrow(id);
    }

    @Transactional
    public CategoryResponseDTO create(CategoryRequestDTO request) {
        if (categoryRepository.existsByNameIgnoreCase(request.name())) {
            throw new BusinessException("Category already exists: " + request.name());
        }
        return categoryMapper.toResponseDTO(categoryRepository.save(categoryMapper.toEntity(request)));
    }

    @Transactional
    public CategoryResponseDTO update(Long id, CategoryRequestDTO request) {
        Category category = getOrThrow(id);
        categoryMapper.updateEntity(category, request);
        return categoryMapper.toResponseDTO(categoryRepository.save(category));
    }

    @Transactional
    public void delete(Long id) {
        if (!categoryRepository.existsById(id)) {
            throw new ResourceNotFoundException("Category not found: " + id);
        }
        if (productRepository.existsByCategoryId(id)) {
            throw new BusinessException("Cannot delete a category with products assigned to it: " + id);
        }
        categoryRepository.deleteById(id);
    }

    private Category getOrThrow(Long id) {
        return categoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Category not found: " + id));
    }
}
