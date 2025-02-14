let path = require('path')
const glob = require("glob");
let mix = require('laravel-mix');
const OptimizeThreeWebpackPlugin = require('@vxna/optimize-three-webpack-plugin');
const { PurgeCSSPlugin } = require("purgecss-webpack-plugin");
const BundleAnalyzerPlugin = require('webpack-bundle-analyzer').BundleAnalyzerPlugin;
require('laravel-mix-merge-manifest');

const scssFiles = glob.sync(`resources/js/components/**/*.scss`, { nodir: true })
scssFiles.forEach(function (filepath) {
  mix.sass(filepath, 'dist/css/components.css');
});

const pages = ['about','agents','blog','contacts','distributors','home','news','notFound','object','objects','policy','videos']

pages.forEach(page => {
  const pageStyles = glob.sync(`resources/js/pages/${page}/**/*.scss`, { nodir: true })
  pageStyles.forEach(function (filepath) {
    mix.sass(filepath, `dist/pages/${page}/index.css`)
  });
})


mix.setPublicPath('public')
  .js('resources/js/pages/about/index.jsx', 'dist/pages/about/').react()
  .js('resources/js/pages/agents/index.jsx', 'dist/pages/agents/').react()
  .js('resources/js/pages/blog/index.jsx', 'dist/pages/blog/').react()
  .js('resources/js/pages/contacts/index.jsx', 'dist/pages/contacts/').react()
  .js('resources/js/pages/distributors/index.jsx', 'dist/pages/distributors/').react()
  .js('resources/js/pages/home/index.jsx', 'dist/pages/home/').react()
  .js('resources/js/pages/news/index.jsx', 'dist/pages/news/').react()
  .js('resources/js/pages/notFound/index.jsx', 'dist/pages/notFound/').react()
  .js('resources/js/pages/object/index.jsx', 'dist/pages/object/').react()
  .js('resources/js/pages/objects/index.jsx', 'dist/pages/objects/').react()
  .js('resources/js/pages/policy/index.jsx', 'dist/pages/policy/').react()
  .js('resources/js/pages/videos/index.jsx', 'dist/pages/videos/').react()
  .sass('resources/css/index.scss', 'dist/css/')
  .sass('resources/css/fonts.scss', 'dist/css/')

mix.extract(['@fortawesome'], '/dist/vendors/fortawesome.chunk.js')
  .extract(['@reduxjs', 'redux', 'react-redux'], '/dist/vendors/redux.chunk.js')
  .extract(['htmlparser2', 'entities', 'html-to-react'], '/dist/vendors/htmlparser2.chunk.js')
  .extract(['swiper'], '/dist/vendors/swiper.chunk.js')
  .extract(['axios'], '/dist/vendors/axios.chunk.js')
  .extract(['@lottiefiles'], '/dist/vendors/lottiefiles.chunk.js')
  .extract('/dist/vendors/vendors.chunk.js')

if (mix.inProduction()) {
  mix.version();
}

mix.options({
  runtimeChunkPath: 'dist/js'
}).mergeManifest()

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
    host: '172.16.153.197',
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
    // new OptimizeThreeWebpackPlugin(),  
    // new PurgeCSSPlugin({
    //   paths: glob.sync(`public/build/***/**/*`, { nodir: true }),
    //   safelist: {
    //     greedy: [/__wrapper$/, /__container$/]
    //   }
    // }),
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
  