# Inventory API

A simple Inventory API built with Node.js and Express (CSC418 DevOps for Cloud Computing - Final Lab).

## Endpoints

| Method | Path      | Description                                                         |
|--------|-----------|---------------------------------------------------------------------|
| GET    | `/health` | Returns `{"status":"UP"}` when the application is running            |
| GET    | `/metrics` | Prometheus metrics exposed with prom-client                        |
| POST   | `/stock`  | Body `{"quantity": <int>, "sold": <int>}` returns remaining stock     |

`POST /stock` returns **HTTP 400** when `quantity` or `sold` is not a non-negative integer, or when `sold` exceeds `quantity`.

## Run locally

```bash
npm install
npm test
npm start            # http://localhost:3000
```

## Docker

```bash
docker build -t inventory-api .
docker run -d --name inventory-api -p 3000:3000 inventory-api
curl http://localhost:3000/health
curl -X POST http://localhost:3000/stock -H "Content-Type: application/json" -d '{"quantity":100,"sold":35}'
```

## CI/CD

- `.github/workflows/ci.yml` - GitHub Actions: install, test, then build the Docker image (build only runs if tests pass).
- `Jenkinsfile` - Declarative pipeline on EC2: install, test, build image, deploy container on port 3000.
- `scripts/ec2-setup.sh` - Installs Docker, Node.js and Jenkins on the EC2 instance.

## Monitoring

- `ansible/playbook.yml` - Installs and starts Prometheus and node_exporter as systemd services.
- `ansible/templates/prometheus.yml.j2` - Scrape config for the application and node_exporter.
- `ansible/files/alert_rules.yml` - `AppDown` alert rule.
