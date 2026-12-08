# Payment API - Sistema de Gestão de Pagamentos

API REST desenvolvida em Java com Spring Boot para simulação de um sistema de pagamentos.

---

## Tecnologias utilizadas

- Java 21+
- Spring Boot
- Spring Web
- Springdoc OpenAPI (Swagger)
- Lombok
- Maven

---

## Objetivo do projeto

Este projeto tem como objetivo praticar:

- Arquitetura de APIs REST
- Aplicação de Design Patterns
- Boas práticas com Spring Boot
- Documentação de APIs com Swagger


---

## Funcionalidades

- Criar pagamento
- Processar pagamento via PIX
- Definição dinâmica do método de pagamento
- Retorno de status do pagamento

---

## Endpoints

### Criar pagamento

**POST** `/payments`

#### Request:

```json
{
  "amount": 150.00,
  "type": "PIX"
}