<p align="center"><img src="docs/site/logo.svg" alt="Actuator / Prometheus logo" width="88"></p>

<p align="center">🌐 <strong><a href="https://brianlukonsolo.github.io/JavaActuatorPrometheusHealthCheck/">Open the project page →</a></strong></p>

<p align="center">🎬 <img src="docs/site/preview.gif" alt="Actuator / Prometheus: browser explorer preview, not a running backend" width="760"></p>

## 🌐 Project page

The [project page](https://brianlukonsolo.github.io/JavaActuatorPrometheusHealthCheck/) explains the implementation and includes a browser-only explorer. It does not connect to a running backend. GitHub Pages publishes the `docs/` folder from `main`, without a build step.

---

# Actuator / Prometheus

A compact Spring Boot example connecting Actuator health endpoints with a Prometheus registry. A small starting point for inspecting service signals.

## 🧩 In the source

- **Expose a signal.** The configuration exposes Actuator endpoints and enables the Prometheus endpoint.
- **Start with a component.** CustomHealthIndicator implements HealthIndicator and currently returns Health.up().build().
- **Observe the process.** The Prometheus registry dependency connects application instrumentation to a scrape endpoint.

## 🛠️ Local starting point

```sh
mvn package
docker compose up --build
# Local endpoint: http://localhost:8080/actuator/health
```

The POM references a historical Spring Boot snapshot. Build compatibility and dependency availability should be reviewed in the chosen JDK environment.

## 🔎 Scope

The custom indicator always reports UP; it does not probe a database or upstream service. All Actuator endpoints are exposed by the checked-in configuration. Treat it as a local learning configuration and review endpoint access before deployment.
