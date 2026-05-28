# API de Transcrição de Áudio com Spring Boot

Projeto desenvolvido com Java + Spring Boot para realizar transcrição de áudio utilizando Inteligência Artificial.

---

# Tecnologias Utilizadas

* Java 21
* Spring Boot 3
* Maven
* Swagger/OpenAPI
* OpenAI Whisper API
* Lombok

---

# Estrutura do Projeto

```bash
src/main/java/com/vitor/backend

├── controller
├── service
├── dto
├── config
└── BackendApplication.java
```

---

# Funcionalidades

✅ Upload de áudio
✅ Conversão de fala para texto
✅ API REST
✅ Documentação Swagger
✅ Integração com OpenAI

---

# Como executar o projeto

## 1. Clonar repositório

```bash
git clone https://github.com/VitorFoppa/dio-api-transcricao.git
```

---

## 2. Entrar na pasta

```bash
cd backend
```

---

## 3. Configurar API Key

No arquivo:

```properties
src/main/resources/application.properties
```

adicione:

```properties
openai.api.key=SUA_CHAVE_AQUI
```

---

## 4. Rodar aplicação

Linux/Mac:

```bash
./mvnw spring-boot:run
```

Windows:

```bash
mvnw.cmd spring-boot:run
```

---

# Swagger

Acesse:

```bash
http://localhost:8080/swagger-ui/index.html
```

---

# Endpoint

## Transcrever áudio

```http
POST /speech/transcrever
```

### Content-Type

```http
multipart/form-data
```

### Parâmetro

| Nome  | Tipo |
| ----- | ---- |
| audio | File |

---

# Exemplo de resposta

```json
{
  "texto": "Olá mundo"
}
```

---

# Fluxo da Aplicação

```text
Cliente envia áudio
        ↓
Controller recebe arquivo
        ↓
Service envia para OpenAI
        ↓
Whisper processa áudio
        ↓
API retorna texto
```

---

# 👨‍💻 Autor

Desenvolvido por Vitor Foppa.

```
```
