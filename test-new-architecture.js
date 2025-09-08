/**
 * 测试新架构的内容管理功能
 * 这个脚本用于验证重构后的系统是否正常工作
 */

const fs = require('fs');
const path = require('path');

// 测试配置
const TEST_CONFIG = {
  contentDir: './content',
  libDir: './lib',
  verbose: true
};

// 日志函数
function log(message, type = 'info') {
  if (!TEST_CONFIG.verbose) return;
  const timestamp = new Date().toISOString();
  const prefix = type === 'error' ? '❌' : type === 'success' ? '✅' : 'ℹ️';
  console.log(`${prefix} [${timestamp}] ${message}`);
}

// 检查文件是否存在
function checkFileExists(filePath) {
  try {
    return fs.existsSync(filePath);
  } catch (error) {
    return false;
  }
}

// 检查JSON文件格式
function validateJsonFile(filePath) {
  try {
    const content = fs.readFileSync(filePath, 'utf8');
    JSON.parse(content);
    return true;
  } catch (error) {
    log(`JSON格式错误: ${filePath} - ${error.message}`, 'error');
    return false;
  }
}

// 测试文件结构
function testFileStructure() {
  log('开始测试文件结构...');
  
  const requiredFiles = [
    // 类型定义
    'lib/types/base.ts',
    'lib/types/blog.ts',
    'lib/types/component.ts',
    'lib/types/gallery.ts',
    'lib/types/index.ts',
    
    // 服务文件
    'lib/services/content-manager.ts',
    'lib/services/markdown-parser.ts',
    'lib/services/search-service.ts',
    'lib/services/blog-service.ts',
    'lib/services/index.ts',
    
    // 内容文件
    'content/blog/index.json',
    'content/components/index.json',
    'content/gallery/index.json',
    'content/gallery/categories.json',
    'content/metadata/site-config.json',
    'content/metadata/navigation.json',
    'content/metadata/seo-defaults.json',
    
    // 示例文章
    'content/blog/getting-started.md',
    'content/blog/image-processing-guide.md'
  ];
  
  let passed = 0;
  let failed = 0;
  
  requiredFiles.forEach(file => {
    if (checkFileExists(file)) {
      log(`✓ ${file}`, 'success');
      passed++;
    } else {
      log(`✗ ${file} 不存在`, 'error');
      failed++;
    }
  });
  
  log(`文件结构测试完成: ${passed} 通过, ${failed} 失败`);
  return failed === 0;
}

// 测试JSON配置文件
function testJsonConfigs() {
  log('开始测试JSON配置文件...');
  
  const jsonFiles = [
    'content/blog/index.json',
    'content/components/index.json',
    'content/gallery/index.json',
    'content/gallery/categories.json',
    'content/metadata/site-config.json',
    'content/metadata/navigation.json',
    'content/metadata/seo-defaults.json'
  ];
  
  let passed = 0;
  let failed = 0;
  
  jsonFiles.forEach(file => {
    if (checkFileExists(file) && validateJsonFile(file)) {
      log(`✓ ${file} JSON格式正确`, 'success');
      passed++;
    } else {
      log(`✗ ${file} JSON格式错误或文件不存在`, 'error');
      failed++;
    }
  });
  
  log(`JSON配置测试完成: ${passed} 通过, ${failed} 失败`);
  return failed === 0;
}

// 测试内容数据
function testContentData() {
  log('开始测试内容数据...');
  
  try {
    // 测试博客数据
    const blogData = JSON.parse(fs.readFileSync('content/blog/index.json', 'utf8'));
    log(`博客文章数量: ${blogData.totalPosts}`);
    log(`博客分类数量: ${blogData.categories.length}`);
    
    // 测试组件数据
    const componentData = JSON.parse(fs.readFileSync('content/components/index.json', 'utf8'));
    log(`组件数量: ${componentData.totalComponents}`);
    log(`组件分类数量: ${componentData.categories.length}`);
    
    // 测试图片库数据
    const galleryData = JSON.parse(fs.readFileSync('content/gallery/index.json', 'utf8'));
    log(`图片数量: ${galleryData.totalImages}`);
    log(`图片集合数量: ${galleryData.collections.length}`);
    
    // 测试图片分类
    const galleryCategories = JSON.parse(fs.readFileSync('content/gallery/categories.json', 'utf8'));
    log(`图片分类数量: ${galleryCategories.categories.length}`);
    
    log('内容数据测试通过', 'success');
    return true;
  } catch (error) {
    log(`内容数据测试失败: ${error.message}`, 'error');
    return false;
  }
}

// 测试Markdown文件
function testMarkdownFiles() {
  log('开始测试Markdown文件...');
  
  const markdownFiles = [
    'content/blog/getting-started.md',
    'content/blog/image-processing-guide.md'
  ];
  
  let passed = 0;
  let failed = 0;
  
  markdownFiles.forEach(file => {
    if (checkFileExists(file)) {
      try {
        const content = fs.readFileSync(file, 'utf8');
        // 检查是否有frontmatter
        if (content.startsWith('---')) {
          log(`✓ ${file} 格式正确`, 'success');
          passed++;
        } else {
          log(`✗ ${file} 缺少frontmatter`, 'error');
          failed++;
        }
      } catch (error) {
        log(`✗ ${file} 读取失败: ${error.message}`, 'error');
        failed++;
      }
    } else {
      log(`✗ ${file} 不存在`, 'error');
      failed++;
    }
  });
  
  log(`Markdown文件测试完成: ${passed} 通过, ${failed} 失败`);
  return failed === 0;
}

// 生成测试报告
function generateReport(results) {
  log('\n=== 测试报告 ===');
  
  const totalTests = Object.keys(results).length;
  const passedTests = Object.values(results).filter(Boolean).length;
  const failedTests = totalTests - passedTests;
  
  Object.entries(results).forEach(([test, passed]) => {
    const status = passed ? '✅ 通过' : '❌ 失败';
    log(`${test}: ${status}`);
  });
  
  log(`\n总计: ${totalTests} 项测试, ${passedTests} 通过, ${failedTests} 失败`);
  
  if (failedTests === 0) {
    log('🎉 所有测试通过！新架构重构成功！', 'success');
  } else {
    log('⚠️ 部分测试失败，请检查相关文件', 'error');
  }
  
  return failedTests === 0;
}

// 主测试函数
function runTests() {
  log('开始测试新架构...');
  log('='.repeat(50));
  
  const results = {
    '文件结构': testFileStructure(),
    'JSON配置': testJsonConfigs(),
    '内容数据': testContentData(),
    'Markdown文件': testMarkdownFiles()
  };
  
  log('='.repeat(50));
  return generateReport(results);
}

// 运行测试
if (require.main === module) {
  const success = runTests();
  process.exit(success ? 0 : 1);
}

module.exports = {
  runTests,
  testFileStructure,
  testJsonConfigs,
  testContentData,
  testMarkdownFiles
};