// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-09-18',
    devtools: { enabled: true },
    ssr: true,
    devServer: { port: 3006 },

    runtimeConfig: {
      public: {
        siteUrl: process.env.NUXT_PUBLIC_SITE_URL,
        graphqlEndpoint: process.env.GQL_HOST || ''
      },
    },
    site: {
      url: process.env.NUXT_PUBLIC_SITE_URL,
    },
    sitemap: {
      hostname: process.env.NUXT_PUBLIC_SITE_URL,
      exclude: [
        '/about/team',
        '/about/methodology',
        '/en/**',
      ],
      defaults: {
        lastmod: new Date().toISOString(),
      },
      autoI18n: false,
    },
    imports: {
        autoImport: true,
    },
    app: {
        pageTransition: { name: 'page', mode: 'out-in' },
        head: {
            htmlAttrs: { lang: 'en' },
            title: 'Gamma Neutral Consulting Inc.',
            meta: [
                { name: 'theme-color', content: '#8b5cf6' },
                { name: 'msapplication-TileColor', content: '#8b5cf6' }
            ],
            link: [
                { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
                { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '32x32' },
                { rel: 'icon', type: 'image/png', href: '/favicon-192.png', sizes: '192x192' },
                { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
                { rel: 'manifest', href: '/site.webmanifest' },
                { rel: 'preconnect', href: 'https://cdn.jsdelivr.net', crossorigin: '' },
                { rel: 'preconnect', href: 'https://cdnjs.cloudflare.com', crossorigin: '' },
                { rel: 'dns-prefetch', href: 'https://cdn.jsdelivr.net' },
                { rel: 'dns-prefetch', href: 'https://cdnjs.cloudflare.com' },
                { rel: 'stylesheet', href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css', media: 'print', onload: 'this.media="all"' },
                { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css', media: 'print', onload: 'this.media="all"' }
            ],
            script: [
                {
                    innerHTML: "(function(){try{var t=localStorage.getItem('theme');if(t!=='dark'&&t!=='light'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';}var h=document.documentElement;h.setAttribute('data-bs-theme',t);h.classList.remove('dark-mode','light-mode');h.classList.add(t==='dark'?'dark-mode':'light-mode');}catch(e){}})();",
                    tagPosition: 'head',
                },
                { src: 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js', tagPosition: 'bodyClose' },
            ]
        },
    },
    modules: [
        // Core modules first
        '@pinia/nuxt',

        // Load internal feature modules. Please keep this list
        // ordered by alphabetic order A-Z
        '~/domains/aboutus/index.ts',
        '~/domains/careers/index.ts',
        '~/domains/contactus/index.ts',
        '~/domains/faq/index.ts',
        '~/domains/homepage/index.ts',
        '~/domains/privacy-policy/index.ts',
        '~/domains/services/index.ts',

        '@nuxt/image',
        'nuxt-simple-sitemap',
    ],

    css: [
        'bootstrap/dist/css/bootstrap.min.css',
        '~/assets/scss/theme.scss',
        '~/assets/icons/around-icons.min.css',
    ],

    vite: {
        json: {
            namedExports: false,
        },
        resolve: {
            alias: {
                '@assets': '/assets',
            },
        },
        css: {
            preprocessorOptions: {
                scss: {
                    additionalData: '@use "@/assets/scss/variables" as *;',
                    silenceDeprecations: ['import', 'global-builtin', 'color-functions'],
                    quietDeps: true,
                },
            },
        },
    },
    image: {
        cloudinary: {
          baseURL: 'https://res.cloudinary.com/dsj9xpvap/image/fetch/'
        },
        domains: ['https://arndhub-prod.s3.eu-west-3.amazonaws.com'],
        provider: 'cloudinary',
        loading: 'lazy',
        modifiers: {
          effect: 'sharpen:100',
          quality: 'auto:best',
        },
      },

    nitro: {
      prerender: {
        routes: [
          '/',
          '/services',
          '/services/ai-intelligent-systems',
          '/services/data-engineering-platforms',
          '/services/cloud-strategy-engineering',
          '/services/cybersecurity',
          '/services/business-intelligence',
          '/services/big-data',
          '/about',
          '/contact',
          '/faq',
          '/careers',
          '/industries',
          '/privacy-policy',
          '/terms-of-service',
        ],
      },
    },

})
