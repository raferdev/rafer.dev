import type { StorybookConfig } from '@storybook/nextjs'

const path = require('path')

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    {
      name: '@storybook/addon-styling-webpack',

      options: {
        rules: [
          {
            test: /\.css$/,
            sideEffects: true,
            use: [
              require.resolve('style-loader'),
              {
                loader: require.resolve('css-loader'),
                options: {
                  importLoaders: 1,
                  url: { filter: (url: string) => !url.startsWith('/') },
                },
              },
              {
                loader: require.resolve('postcss-loader'),
                options: {
                  implementation: require.resolve('postcss'),
                },
              },
            ],
          },
        ],
      },
    },
    '@storybook/addon-mdx-gfm',
  ],

  // Storybook's own analytics, only when the deploy provides them.
  previewHead: (head) =>
    process.env.GA_STORYBOOK_SRC
      ? `${head}
  <script async src="${process.env.GA_STORYBOOK_SRC}"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${process.env.GA_STORYBOOK_ID}');
  </script>`
      : head,
  // Site components validate the site's GA settings (src/config/env.ts). Storybook has
  // its own analytics above, so the site's stay empty here.
  env: (config) => ({
    ...config,
    NEXT_PUBLIC_GA_SRC: '',
    NEXT_PUBLIC_GA_TAG_ID: '',
  }),
  staticDirs: ['public', { from: '../public/brand', to: '/brand' }],
  core: {
    disableWhatsNewNotifications: true,
    disableTelemetry: true,
  },
  framework: {
    name: '@storybook/nextjs',
    options: {},
  },

  docs: {
    autodocs: 'tag',
    defaultName: 'Raferdev',
  },

  webpackFinal: async (config, {}) => {
    if (!config.resolve) {
      throw new Error('config.resolve is undefined')
    }
    config.devtool = 'inline-source-map'
    config.resolve.alias = {
      ...config.resolve.alias,
      '@': path.resolve(__dirname, '../src'),
    }
    return config
  },
}

export default config
