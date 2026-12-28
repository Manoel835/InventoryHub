package com.stockhub.modules.categories.mapper;

import com.stockhub.modules.categories.dto.CategoryRequestDTO;
import com.stockhub.modules.categories.dto.CategoryResponseDTO;
import com.stockhub.modules.categories.entity.Category;
import org.springframework.stereotype.Component;

@Component
public class CategoryMapper {

    public Category toEntity(CategoryRequestDTO dto) {
        return Category.builder()
                .name(dto.name())
                .description(dto.description())
                .active(true)
                .build();
    }

    public void updateEntity(Category category, CategoryRequestDTO dto) {
        category.setName(dto.name());
        category.setDescription(dto.description());
    }

    public CategoryResponseDTO toResponseDTO(Category category) {
        return new CategoryResponseDTO(category.getId(), category.getName(), category.getDescription(), category.isActive());
    }
}
