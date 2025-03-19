let path = require('path')
const glob = require("glob");
let mix = require('laravel-mix');
const OptimizeThreeWebpackPlugin = require('@vxna/optimize-three-webpack-plugin');
const { PurgeCSSPlugin } = require("purgecss-webpack-plugin");
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
require('laravel-mix-merge-manifest');
const Dotenv = require('dotenv-webpack');
const webpack = require('webpack');
const { env } = require('process');

const scssFiles = glob.sync(`resources/js/components/**/*.scss`, { nodir: true })
scssFiles.forEach(function (filepath) {
  mix.sass(filepath, 'build/css/components.css');
});

const pages = ['about','agents','blog','contacts','distributors','home','news','notFound','object','objects','policy','videos']

pages.forEach(page => {
  const pageStyles = glob.sync(`resources/js/pages/${page}/**/*.scss`, { nodir: true })
  pageStyles.forEach(function (filepath) {
    mix.sass(filepath, `build/js/${page}/index.css`).version();
  });
})


mix.setPublicPath('public/')
  .js('resources/js/pages/about/index.jsx', 'build/js/about').react().version()
  .js('resources/js/pages/agents/index.jsx', 'build/js/agents').react().version()
  .js('resources/js/pages/blog/index.jsx', 'build/js/blog').react().version()
  .js('resources/js/pages/contacts/index.jsx', 'build/js/contacts').react().version()
  .js('resources/js/pages/distributors/index.jsx', 'build/js/distributors').react().version()
  .js('resources/js/pages/home/index.jsx', 'build/js/home').react().version()
  .js('resources/js/pages/news/index.jsx', 'build/js/news').react().version()
  .js('resources/js/pages/notFound/index.jsx', 'build/js/notFound').react().version()
  .js('resources/js/pages/object/index.jsx', 'build/js/object').react().version()
  .js('resources/js/pages/objects/index.jsx', 'build/js/objects').react().version()
  .js('resources/js/pages/policy/index.jsx', 'build/js/policy').react().version()
  .js('resources/js/pages/videos/index.jsx', 'build/js/videos').react().version()
  .sass('resources/css/index.scss', 'build/css/').version()
  .sass('resources/css/fonts.scss', 'build/css/').version()

mix.js('resources/js/pages/home/3d/index.jsx', 'build/js/model.js')

mix.extract(['@fortawesome'], '/build/js/icons.chunk.js')
  .extract(['@reduxjs', 'redux', 'react-redux'], '/build/js/redux.chunk.js')
  .extract(['htmlparser2', 'entities', 'html-to-react'], '/build/js/htmlparser.chunk.js')
  .extract(['three'], '/build/js/three.chunk.js')
  .extract(['swiper'], '/build/js/swiper.chunk.js')
  .extract(['axios'], '/build/js/axios.chunk.js')
  .extract('/build/js/vendors.chunk.js')
  .mergeManifest()

mix.alias({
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
    host: env.DEV_HOST,
    port: 8000
  }
})

mix.webpackConfig({
  resolve: {
    fallback: {
        buffer: require.resolve('buffer/'),
    },
  },
  plugins: [
    // new BundleAnalyzerPlugin(),
    new OptimizeThreeWebpackPlugin(),
    mix.inProduction() ? new PurgeCSSPlugin({
      paths: glob.sync(`public/build/***/**/*`, { nodir: true }),
      safelist: {
        greedy: [/__wrapper$/, /__container$/]
      }
    }) : false,
    new Dotenv({
      path: '.env',
    }),
    new webpack.DefinePlugin({
      'process.env.SMARTCAPTCHA_CLIENT_KEY': JSON.stringify(env.SMARTCAPTCHA_CLIENT_KEY),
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
  