const testLine = '固伤暴击等级 + 12 抗固爆 + 12';

console.log('========================================');
console.log('正则表达式详细调试');
console.log('========================================\n');

console.log('测试行:', testLine);
console.log('长度:', testLine.length);
console.log('字符编码检查:');
for (let i = 0; i < testLine.length; i++) {
  const char = testLine[i];
  const code = char.charCodeAt(0);
  const isChinese = code >= 0x4e00 && code <= 0x9fa5;
  const isLetter = (code >= 0x41 && code <= 0x5a) || (code >= 0x61 && code <= 0x7a);
  const isDigit = code >= 0x30 && code <= 0x39;
  const isSpace = code === 0x20;
  const isPlus = code === 0x2b;
  
  console.log(`  [${i}] "${char}" (U+${code.toString(16).toUpperCase().padStart(4, '0')}) 中文:${isChinese} 字母:${isLetter} 数字:${isDigit} 空格:${isSpace} 加号:${isPlus}`);
}

console.log('\n========================================');
console.log('测试不同的正则表达式');
console.log('========================================\n');

const regexTests = [
  {
    name: '原始正则',
    regex: /([\u4e00-\u9fa5a-zA-Z]+)\s*([+-]?\d+(?:\.\d+)?%?)/g
  },
  {
    name: '简化正则（不带百分号）',
    regex: /([\u4e00-\u9fa5a-zA-Z]+)\s*([+-]?\d+)/g
  },
  {
    name: '更宽松的正则',
    regex: /([\u4e00-\u9fa5]+)\s*([+-]?\d+)/g
  },
  {
    name: '最宽松的正则',
    regex: /([^\d]+)\s*([+-]?\d+)/g
  }
];

regexTests.forEach(test => {
  console.log(`测试: ${test.name}`);
  console.log(`正则: ${test.regex}`);
  const matches = [...testLine.matchAll(test.regex)];
  console.log(`匹配数: ${matches.length}`);
  
  if (matches.length > 0) {
    matches.forEach((match, index) => {
      console.log(`  匹配 ${index + 1}: "${match[0]}" -> 属性:"${match[1]}" 值:"${match[2]}"`);
    });
  } else {
    console.log('  ❌ 无匹配');
  }
  console.log('');
});

console.log('========================================');
