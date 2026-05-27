package com.vitor.backend.strategy;

import com.vitor.backend.model.Payment;

public interface PaymentStrategy {
    Payment process(Payment payment);
}