package com.stockhub.modules.suppliers.entity;

import com.stockhub.common.entity.BaseEntity;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import lombok.experimental.SuperBuilder;

@Getter
@Setter
@Entity
@Table(name = "suppliers")
@NoArgsConstructor
@SuperBuilder
public class Supplier extends BaseEntity {

    @Column(nullable = false, length = 160)
    private String name;

    @Column(nullable = false, unique = true, length = 32)
    private String document;

    @Column(length = 160)
    private String email;

    @Column(length = 32)
    private String phone;

    @Column(length = 255)
    private String address;

    @Column(nullable = false)
    private boolean active;
}
