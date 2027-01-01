# buefy-nuxt-starter

Opinionated [Buefy](https://buefy.org) and [Nuxt](https://nuxt.com) starter template, with secure defaults and a working example of every component.

## Setup

Requires Node.js 22.22.3+, 24.15+ or 26+.

```sh
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run preview    # serve the production build
npm run typecheck
npm test           # builds the app, then checks headers, the API and component coverage
```

## Pages

| Page | Shows |
|---|---|
| `/forms` | Inputs, selections, uploads and a form that posts to `/api/contact` |
| `/pickers` | Date, time, clock and color pickers |
| `/data` | Table, pagination, tree, tags, badges, progress |
| `/navigation` | Breadcrumb, tabs, steps, menu, dropdown, sidebar |
| `/feedback` | Dialog, modal, toast, snackbar, notification, loading, tooltip |
| `/layout` | Buttons, icons, images, carousel, collapse, theme switcher |
| `/nuxt` | Nuxt's built-in components and `@nuxt/image` |

[`@buefy/nuxt`](https://github.com/buefy/nuxt) sets up Buefy. Its components and composables such as `useToast()` work without imports, and components that you don't use stay out of the app's JavaScript. Set [Buefy's options](https://buefy.org/documentation/constructor-options) in `buefy.options` in `nuxt.config.ts`.

## Security

[`nuxt-security`](https://nuxt-security.vercel.app) is configured in `nuxt.config.ts`. It is strict by default, and only `nuxt dev` relaxes it.

- **Content Security Policy:** scripts need a per-request nonce. Inline styles are allowed because Buefy sets `style` attributes at runtime. To load anything from another domain, add that domain to the policy.
- **CSRF:** `POST`, `PUT` and `PATCH` requests need a token. Send them with `$csrfFetch` or `useCsrfFetch`.
- **Rate and size limits:** set globally, with tighter limits for `/api/contact`.
- **HSTS:** production responses tell browsers to use HTTPS for this domain and all its subdomains for a year. Adjust `strictTransportSecurity` if a subdomain still needs HTTP.

### Before you deploy

- **Rate limiting trusts `X-Forwarded-For`.** Run the app behind a proxy that overwrites that header, or set `security.rateLimiter.ipHeader` to one your proxy controls. Otherwise clients can dodge the limit. Counts are kept in memory per process; configure a shared `driver` if you run several.
- **The size limit reads `Content-Length`.** Set a body size limit on the proxy too, to cover chunked requests.

### Buefy renders some strings as HTML

The `message` of a dialog, toast, snackbar or notification, and the `content` of a modal opened from code, are inserted as HTML. Never pass user input to them. Use the component with a slot instead:

```vue
<div v-if="open"><BToast @close="open = false">{{ userText }}</BToast></div>
```

Keep the wrapper: toasts and snackbars move their own element when they open, which breaks a `v-if` placed directly on them.

### Dependency overrides

`package.json` overrides `tar` and `minimatch` for two build-time dependencies of Nitro whose own ranges still allow only vulnerable versions. Remove each override once `npm audit` stays clean without it.
