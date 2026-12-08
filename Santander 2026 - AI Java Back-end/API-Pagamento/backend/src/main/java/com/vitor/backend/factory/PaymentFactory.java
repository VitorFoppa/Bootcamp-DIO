package com.vitor.backend.factory;

import org.springframework.stereotype.Component;

import com.vitor.backend.model.PaymentType;
import com.vitor.backend.strategy.PaymentStrategy;
import com.vitor.backend.strategy.PixPaymentStrategy;

@Component
public class PaymentFactory {

    private final PixPaymentStrategy pixPaymentStrategy;

    public PaymentFactory(PixPaymentStrategy pixPaymentStrategy) {
        this.pixPaymentStrategy = pixPaymentStrategy;
    }

    public PaymentStrategy getStrategy(PaymentType type) {
        return switch (type) {
            case PIX -> pixPaymentStrategy;
        };
    }
}
