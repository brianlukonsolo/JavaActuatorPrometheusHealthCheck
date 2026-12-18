window.PROJECT = {
  "repo": "JavaActuatorPrometheusHealthCheck",
  "name": "Actuator / Prometheus",
  "mark": "pulse",
  "accent": "#2e6b63",
  "soft": "#e7f1ee",
  "eyebrow": "JAVA / SPRING BOOT / MICROMETER",
  "title": "Make the process",
  "italic": "observable.",
  "intro": "A compact Spring Boot example connecting Actuator health endpoints with a Prometheus registry. A small starting point for inspecting service signals.",
  "tags": [
    "Java 17",
    "Actuator",
    "Prometheus registry"
  ],
  "figure": [
    "APPLICATION",
    "HEALTH INDICATOR",
    "METRICS ENDPOINT"
  ],
  "heroCode": "GET /actuator/health\n\n{ \"status\": \"UP\" }",
  "facts": [
    [
      "Java 17",
      "SOURCE RUNTIME"
    ],
    [
      "Actuator",
      "MANAGEMENT ENDPOINTS"
    ],
    [
      "Micrometer",
      "METRICS INTEGRATION"
    ],
    [
      "8080",
      "COMPOSE HOST PORT"
    ]
  ],
  "features": [
    [
      "Expose a signal.",
      "The configuration exposes Actuator endpoints and enables the Prometheus endpoint."
    ],
    [
      "Start with a component.",
      "CustomHealthIndicator implements HealthIndicator and currently returns Health.up().build()."
    ],
    [
      "Observe the process.",
      "The Prometheus registry dependency connects application instrumentation to a scrape endpoint."
    ]
  ],
  "flow": [
    "HTTP management request",
    "Spring Boot Actuator",
    "Health or metrics response"
  ],
  "code": "@Component\npublic class CustomHealthIndicator implements HealthIndicator {\n    public Health health() {\n        return Health.up().build();\n    }\n}",
  "codeFile": "src/main/java/com/example/javaactuatorprometheushealthcheck/CustomHealthIndicator.java",
  "start": "mvn package\ndocker compose up --build\n# Local endpoint: http://localhost:8080/actuator/health",
  "startNote": "The POM references a historical Spring Boot snapshot. Build compatibility and dependency availability should be reviewed in the chosen JDK environment.",
  "scope": "The custom indicator always reports UP; it does not probe a database or upstream service. All Actuator endpoints are exposed by the checked-in configuration. Treat it as a local learning configuration and review endpoint access before deployment.",
  "sources": [
    "pom.xml",
    "src/main/resources/application.properties",
    "src/main/java/com/example/javaactuatorprometheushealthcheck/CustomHealthIndicator.java",
    "docker-compose.yml"
  ],
  "demo": "health",
  "demoTitle": "Inspect the management surface.",
  "demoDescription": "Choose an endpoint to inspect a labelled sample. This page is not connected to a JVM and does not report live health or performance.",
  "fields": [
    [
      "endpoint",
      "Management endpoint",
      "/actuator/health",
      [
        "/actuator/health",
        "/actuator/prometheus",
        "/actuator/info"
      ]
    ]
  ],
  "action": "Inspect sample",
  "test": "UP"
};
