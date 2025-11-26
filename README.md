# Projeto Nginx Visual

Projeto demonstrando load balancing com Nginx e múltiplas APIs Node.js.

## Estrutura do Projeto

- **api-01**: Primeira API Node.js (porta 3001)
- **api-02**: Segunda API Node.js (porta 3002)
- **nginx**: Servidor Nginx configurado como load balancer (porta 80)
- **visualizer**: Visualizador de dados

## Como Executar

```bash
docker-compose up --build
```

O projeto estará disponível em:
- Nginx (load balancer): http://localhost
- API-01: http://localhost:3001
- API-02: http://localhost:3002

## Tecnologias

- Node.js
- Express
- Nginx
- Docker
- Docker Compose

