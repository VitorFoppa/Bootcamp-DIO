package com.vitor.backend.strategy;

import org.springframework.stereotype.Component;

import com.vitor.backend.model.Payment;
import com.vitor.backend.model.PaymentStatus;

@Component
public class PixPaymentStrategy implements PaymentStrategy {

    @Override
    public Payment process(Payment payment) {
        System.out.println("Processando pagamento via PIX...");

        payment.setStatus(PaymentStatus.COMPLETED);

        return payment;
    }
}