package com.vitor.backend.service;

import java.util.UUID;

import org.springframework.stereotype.Service;

import com.vitor.backend.dto.PaymentRequestDTO;
import com.vitor.backend.factory.PaymentFactory;
import com.vitor.backend.model.Payment;
import com.vitor.backend.model.PaymentStatus;

@Service
public class PaymentService {

    private final PaymentFactory factory;

    public PaymentService(PaymentFactory factory) {
        this.factory = factory;
    }

    public Payment process(PaymentRequestDTO dto) {

        Payment payment = new Payment(
                UUID.randomUUID(),
                dto.getAmount(),
                PaymentStatus.PENDING,
                dto.getType()
        );

        return factory
                .getStrategy(dto.getType())
                .process(payment);
    }
}
