import { defineRailway, image, preserve, project, service } from "railway/iac";

export default defineRailway(() => {
  const Site = service("Site", {
    source: image("ghcr.io/bcm-works/site:latest", {
      autoUpdates: {
        schedule: [
          { day: 0, endHour: 24, startHour: 0 },
          { day: 1, endHour: 24, startHour: 0 },
          { day: 2, endHour: 24, startHour: 0 },
          { day: 3, endHour: 24, startHour: 0 },
          { day: 4, endHour: 24, startHour: 0 },
          { day: 5, endHour: 24, startHour: 0 },
          { day: 6, endHour: 24, startHour: 0 },
        ],
        type: "patch",
      },
    }),
    build: { buildEnvironment: "V3", builder: "RAILPACK" },
    healthcheckTimeout: 1000,
    replicas: { "asia-southeast1-eqsg3a": 1 },
    deploy: {
      healthcheckPort: 8000,
      healthcheckType: "TCP",
      limitOverride: { containers: { cpu: 8, memoryBytes: 8000000000 } },
      registryCredentials: { password: "*****", username: "*****" },
    },
    networking: { privateNetworkEndpoint: "bcm-site" },
    tracing: { enabled: true },
    env: {
      GITHUB_REPO: preserve(),
      GITHUB_USERNAME: preserve(),
      PORT: preserve(),
      OTEL_LOGS_EXPORTER: "none",
      OTEL_METRICS_EXPORTER: "none",
      SITE_AUTHOR: preserve(),
      SITE_BUILD_DIR: preserve(),
      SITE_DESC: preserve(),
      SITE_ENV: preserve(),
      SITE_FEED_DEFAULT_TITLE: preserve(),
      SITE_FEED_DESC: preserve(),
      SITE_FEED_TITLE: preserve(),
      SITE_LANG: preserve(),
      SITE_PORT: preserve(),
      SITE_PUBLIC_DIR: preserve(),
      SITE_TIMEZONE: preserve(),
      SITE_TITLE: preserve(),
      SITE_URL: preserve(),
    },
  });

  return project("bcm", {
    variables: { managed: true },
    resources: [Site],
  });
});
