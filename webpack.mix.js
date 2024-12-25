let path = require('path')
const glob = require("glob");
let mix = require('laravel-mix');
const OptimizeThreeWebpackPlugin = require('@vxna/optimize-three-webpack-plugin');
const { PurgeCSSPlugin } = require("purgecss-webpack-plugin");


mix.setPublicPath('public/')
  .js('resources/js/pages/about/index.jsx', 'build/js/about').react()
  .sass('resources/js/pages/about/index.scss', 'build/js/about')
  .js('resources/js/pages/agents/index.jsx', 'build/js/agents').react()
  .sass('resources/js/pages/agents/index.scss', 'build/js/agents')
  .js('resources/js/pages/blog/index.jsx', 'build/js/blog').react()
  .sass('resources/js/pages/blog/index.scss', 'build/js/blog')
  .js('resources/js/pages/contacts/index.jsx', 'build/js/contacts').react()
  .sass('resources/js/pages/contacts/index.scss', 'build/js/contacts')
  .js('resources/js/pages/distributors/index.jsx', 'build/js/distributors').react()
  .sass('resources/js/pages/distributors/index.scss', 'build/js/distributors')
  .js('resources/js/pages/home/index.jsx', 'build/js/home').react()
  .sass('resources/js/pages/home/index.scss', 'build/js/home')
  .js('resources/js/pages/news/index.jsx', 'build/js/news').react()
  .sass('resources/js/pages/news/index.scss', 'build/js/news')
  .js('resources/js/pages/notFound/index.jsx', 'build/js/notFound').react()
  .sass('resources/js/pages/notFound/index.scss', 'build/js/notFound')
  .js('resources/js/pages/object/index.jsx', 'build/js/object').react()
  .sass('resources/js/pages/object/index.scss', 'build/js/object')
  .js('resources/js/pages/objects/index.jsx', 'build/js/objects').react()
  .sass('resources/js/pages/objects/index.scss', 'build/js/objects')
  .js('resources/js/pages/policy/index.jsx', 'build/js/policy').react()
  .sass('resources/js/pages/policy/index.scss', 'build/js/policy')
  .js('resources/js/pages/videos/index.jsx', 'build/js/videos').react()
  .sass('resources/js/pages/videos/index.scss', 'build/js/videos')
  .sass('resources/css/index.scss', 'build/css/')
  .sass('resources/css/fonts.scss', 'build/css/')
  .js('resources/js/components/3d/index.jsx', 'build/js/home/model.js')
  .alias({
    '~bootstrap': path.resolve(__dirname, 'node_modules/bootstrap'),
    '~fonts': path.resolve(__dirname, 'resources/fonts'),
    '~styles': path.resolve(__dirname, 'resources/css'),
    '@layout': path.resolve(__dirname, 'resources/js/pages/_layout'),
    '@components': path.resolve(__dirname, 'resources/js/components'),
    '@data': path.resolve(__dirname, 'resources/data'),
    '@pages': path.resolve(__dirname, 'resources/js/pages'),
    '@libs': path.resolve(__dirname, 'resources/js/libs'),
    '@': path.resolve(__dirname, 'resources/js/src')
  })
  .options({
    hmrOptions: {
      host: '172.16.153.176',
      port: 8000
    }
  })
  .webpackConfig({
    plugins: [
      new OptimizeThreeWebpackPlugin(),
      new PurgeCSSPlugin({
        paths: glob.sync(`public/build/***/**/*`, { nodir: true }),
        safelist: {
          greedy: [/wrapper$/, /container$/]
        }
      }),
    ],
    devServer: {
      proxy: {
          '*': 'http://localhost:8000'
      }
    },
    stats: {
      children: true
    }
  });
  