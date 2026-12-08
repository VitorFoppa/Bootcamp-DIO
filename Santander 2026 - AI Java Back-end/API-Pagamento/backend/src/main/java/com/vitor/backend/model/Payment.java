package com.vitor.backend.model;

import lombok.AllArgsConstructor;
import lombok.Data;

import java.math.BigDecimal;
import java.util.UUID;

@Data
@AllArgsConstructor
public class Payment {
    private UUID id;
    private BigDecimal amount;
    private PaymentStatus status;
    private PaymentType type;
}