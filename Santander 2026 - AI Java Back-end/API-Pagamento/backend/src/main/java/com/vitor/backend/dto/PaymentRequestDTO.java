package com.vitor.backend.dto;

import java.math.BigDecimal;

import com.vitor.backend.model.PaymentType;

import lombok.Data;

@Data
public class PaymentRequestDTO {
    private BigDecimal amount;
    private PaymentType type;
}