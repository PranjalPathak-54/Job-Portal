// Import with `import * as Sentry from "@sentry/node"` if you are using ESM
import * as Sentry from "@sentry/node"
Sentry.init({
  dsn: "https://a9096a45b57da81f24717a77c00fb9dd@o4510811760033792.ingest.us.sentry.io/4510929661198336",
  integrations:[Sentry.mongoIntegration()],
  // For example, automatic IP address collection on events
  sendDefaultPii: true,
});