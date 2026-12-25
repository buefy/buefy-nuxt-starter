// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-24',
  modules: ['nuxt-security', '@nuxt/image'],
  css: ['buefy/dist/css/buefy.css', '@mdi/font/css/materialdesignicons.css'],
  build: {
    transpile: ['buefy']
  },
  experimental: {
    // Only used by /nuxt. Turn these off if you do not need them.
    componentIslands: true,
    ssrErrorBoundary: true
  },
  image: {
    // Only optimize files from public/. Add a host here before using remote images.
    domains: []
  },
  routeRules: {
    '/api/contact': {
      security: {
        rateLimiter: { tokensPerInterval: 10, interval: 60_000 },
        requestSizeLimiter: { maxRequestSizeInBytes: 10_000 }
      }
    }
  },
  security: {
    csrf: true,
    // No CORS headers, so other origins cannot read responses.
    corsHandler: false,
    headers: {
      contentSecurityPolicy: {
        'default-src': ["'self'"],
        'connect-src': ["'self'"],
        'font-src': ["'self'", 'data:'],
        'img-src': ["'self'", 'data:', 'blob:'],
        'script-src': ["'self'", "'strict-dynamic'", "'nonce-{{nonce}}'"],
        // Allows only the fixed onerror handler that NuxtImg and NuxtPicture render.
        'script-src-attr': ["'unsafe-hashes'", "'sha256-bwK6T5wZVTANitXbrTsel7kl/PyCjCd/Dq5Qoz3imjM='"],
        // Buefy sets style attributes at runtime, and nonces do not cover those.
        'style-src': ["'self'", "'unsafe-inline'"],
        'upgrade-insecure-requests': true
      },
      strictTransportSecurity: { maxAge: 31_536_000, includeSubdomains: true }
    }
  },
  // Strict by default; only `nuxt dev` relaxes anything.
  $development: {
    devtools: { enabled: true },
    security: {
      headers: {
        contentSecurityPolicy: {
          'connect-src': ['ws:'],
          'upgrade-insecure-requests': false
        },
        strictTransportSecurity: false
      }
    }
  }
})
