# Option 2: Configuring Webpack (v5)

## Option 2: Configuring Webpack (v5)

In Webpack 5, JS minification is handled natively out of the box using `terser-webpack-plugin`. For CSS, use `css-minimizer-webpack-plugin`. For pre-compression, use `compression-webpack-plugin`.

### Step 1: Install Required Plugins

```bash
npm install compression-webpack-plugin css-minimizer-webpack-plugin terser-webpack-plugin --save-dev

```

### Step 2: Update `webpack.config.js`

```javascript
const path = require('path');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CompressionPlugin = require('compression-webpack-plugin');
const zlib = require('zlib');

module.exports = {
  mode: 'production',
  entry: './src/index.js',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'js/[name].[contenthash].js',
    clean: true,
  },
  optimization: {
    minimize: true,
    minimizer: [
      // 1. Minify JavaScript with Terser
      new TerserPlugin({
        terserOptions: {
          compress: {
            drop_console: true, // Remove console.log in production
          },
        },
      }),
      // 2. Minify extracted CSS
      new CssMinimizerPlugin(),
    ],
  },
  plugins: [
    new MiniCssExtractPlugin({
      filename: 'css/[name].[contenthash].css',
    }),

    // 3. Generate Brotli compressed assets (.br)
    new CompressionPlugin({
      filename: '[path][base].br',
      algorithm: 'brotliCompress',
      test: /\.(js|css|html|svg|json)$/,
      compressionOptions: {
        params: {
          [zlib.constants.BROTLI_PARAM_QUALITY]: 11, // Max Brotli compression level
        },
      },
      threshold: 1024, // Only assets > 1KB
      minRatio: 0.8,   // Only save if compression ratio is better than 80%
      deleteOriginalAssets: false,
    }),

    // 4. Generate Gzip compressed assets (.gz)
    new CompressionPlugin({
      filename: '[path][base].gz',
      algorithm: 'gzip',
      test: /\.(js|css|html|svg|json)$/,
      threshold: 1024,
      minRatio: 0.8,
      deleteOriginalAssets: false,
    }),
  ],
};

```

---

## Serving Pre-Compressed Assets on Nginx

Generating `.br` and `.gz` files during build time is only half the battle. Your web server must be configured to check for pre-compressed static files on disk before serving requests:

```nginx
server {
    listen 80;
    server_name example.com;
    root /var/www/my-app/dist;

    # Enable pre-compressed serving
    gzip_static on;
    brotli_static on; # Requires ngx_brotli module compiled into Nginx

    location /assets/ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    location / {
        try_files $uri $uri/ /index.html;
    }
}

```

### Verification

Once deployed, check your browser's Developer Tools network tab on your JS or CSS bundles:

* **Response Header:** `Content-Encoding: br` (or `gzip` on older browsers).
* **HTTP Status:** `200 OK` without dynamic compression overhead or `304 Not Modified`.
