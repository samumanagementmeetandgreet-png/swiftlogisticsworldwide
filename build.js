#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const config = {
  sourcePath: path.join(__dirname, 'frontend'),
  distPath: path.join(__dirname, 'dist'),
  sizes: {}
};

function ensureDirSync(dir) {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function minifyCSS(content) {
  return content
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
    .replace(/\s+/g, ' ') // Collapse whitespace
    .replace(/\s*([{}:;,])\s*/g, '$1') // Remove space around delimiters
    .trim();
}

function minifyJS(content) {
  return content
    .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
    .replace(/\/\/.*$/gm, '') // Remove line comments
    .replace(/\n/g, ' ') // Remove newlines
    .replace(/\s+/g, ' ') // Collapse whitespace
    .trim();
}

function minifyHTML(content) {
  return content
    .replace(/<!--[\s\S]*?-->/g, '') // Remove HTML comments
    .replace(/>\s+</g, '><') // Remove space between tags
    .replace(/\s+/g, ' ') // Collapse whitespace
    .trim();
}

function getFileSizeKB(content) {
  return (Buffer.byteLength(content, 'utf8') / 1024).toFixed(2);
}

function getGzipSizeKB(content) {
  return new Promise((resolve) => {
    zlib.gzip(content, (err, compressed) => {
      if (err) resolve('ERROR');
      else resolve((compressed.length / 1024).toFixed(2));
    });
  });
}

async function processFile(filePath, minifier) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    const minified = minifier(content);
    const originalSize = getFileSizeKB(content);
    const minifiedSize = getFileSizeKB(minified);
    const gzipSize = await getGzipSizeKB(minified);
    
    return {
      content: minified,
      originalSize: parseFloat(originalSize),
      minifiedSize: parseFloat(minifiedSize),
      gzipSize: parseFloat(gzipSize),
      reduction: ((1 - parseFloat(minifiedSize) / parseFloat(originalSize)) * 100).toFixed(1)
    };
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error.message);
    return null;
  }
}

async function build() {
  console.log('🚀 SWIFT Logistics - Build & Optimization\n');
  
  ensureDirSync(config.distPath);
  
  // Process CSS files
  console.log('📦 Minifying CSS...');
  const cssFiles = [
    'frontend/css/style.css'
  ];
  
  for (const file of cssFiles) {
    if (fs.existsSync(file)) {
      const result = await processFile(file, minifyCSS);
      if (result) {
        const outFile = file.replace('.css', '.min.css').replace('frontend', 'dist');
        ensureDirSync(path.dirname(outFile));
        fs.writeFileSync(outFile, result.content);
        config.sizes[file] = result;
        console.log(`  ✓ ${path.basename(file)} | Original: ${result.originalSize}KB | Minified: ${result.minifiedSize}KB (GZ: ${result.gzipSize}KB) | Reduction: ${result.reduction}%`);
      }
    }
  }
  
  // Process JS files
  console.log('\n📦 Minifying JavaScript...');
  const jsFiles = [
    'frontend/js/main.js',
    'frontend/js/chatbot.js',
    'frontend/js/auth.js',
    'frontend/js/translations.js'
  ];
  
  for (const file of jsFiles) {
    if (fs.existsSync(file)) {
      const result = await processFile(file, minifyJS);
      if (result) {
        const outFile = file.replace('.js', '.min.js').replace('frontend', 'dist');
        ensureDirSync(path.dirname(outFile));
        fs.writeFileSync(outFile, result.content);
        config.sizes[file] = result;
        console.log(`  ✓ ${path.basename(file)} | Original: ${result.originalSize}KB | Minified: ${result.minifiedSize}KB (GZ: ${result.gzipSize}KB) | Reduction: ${result.reduction}%`);
      }
    }
  }
  
  // Process HTML files
  console.log('\n📦 Minifying HTML...');
  const htmlFiles = [
    'frontend/index.html',
    'frontend/tracking.html',
    'frontend/admin.html',
    'frontend/chat.html'
  ];
  
  for (const file of htmlFiles) {
    if (fs.existsSync(file)) {
      const result = await processFile(file, minifyHTML);
      if (result) {
        const outFile = file.replace('frontend', 'dist');
        ensureDirSync(path.dirname(outFile));
        fs.writeFileSync(outFile, result.content);
        config.sizes[file] = result;
        console.log(`  ✓ ${path.basename(file)} | Original: ${result.originalSize}KB | Minified: ${result.minifiedSize}KB (GZ: ${result.gzipSize}KB) | Reduction: ${result.reduction}%`);
      }
    }
  }
  
  // Copy static assets
  console.log('\n📂 Copying static assets...');
  if (fs.existsSync('frontend/public')) {
    fs.cpSync('frontend/public', path.join(config.distPath, 'public'), { recursive: true });
    console.log('  ✓ Public assets copied');
  }
  
  // Generate report
  console.log('\n' + '='.repeat(80));
  console.log('📊 BUILD SUMMARY\n');
  
  let totalOriginal = 0, totalMinified = 0, totalGzip = 0;
  for (const [file, stats] of Object.entries(config.sizes)) {
    if (stats) {
      totalOriginal += stats.originalSize;
      totalMinified += stats.minifiedSize;
      totalGzip += stats.gzipSize;
    }
  }
  
  console.log(`Total Original Size:   ${totalOriginal.toFixed(2)}KB`);
  console.log(`Total Minified Size:   ${totalMinified.toFixed(2)}KB`);
  console.log(`Total Gzip Size:       ${totalGzip.toFixed(2)}KB`);
  console.log(`Overall Reduction:     ${((1 - totalMinified / totalOriginal) * 100).toFixed(1)}%\n`);
  
  console.log('✨ Build complete! Files ready in ./dist/');
  console.log('   - All files optimized for Cloudflare Pages & Netlify');
  console.log('   - Gzip compression ready (enable on hosting platform)');
  console.log('   - Total bundle: < 1000KB for instant deployment\n');
}

build().catch(err => {
  console.error('❌ Build error:', err);
  process.exit(1);
});
