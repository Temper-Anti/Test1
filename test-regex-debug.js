import { SoulGemParser } from './src/parser/SoulGemParser.js';

const parser = new SoulGemParser();

console.log('========================================');
console.log('正则表达式调试测试');
console.log('========================================\n');

const testLine = '固伤暴击等级 + 12 抗固爆 + 12';

console.log('测试行:', testLine);
console.log('\n');

const regex = /([\u4e00-\u9fa5a-zA-Z]+)\s*([+-]?\d+(?:\.\d+)?%?)/g;
const matches = [...testLine.matchAll(regex)];

console.log('正则表达式匹配结果:');
console.log('总匹配数:', matches.length);
console.log('\n');

matches.forEach((match, index) => {
  console.log(`匹配 ${index + 1}:`);
  console.log('  完整匹配:', match[0]);
  console.log('  属性名称 (Group 1):', match[1]);
  console.log('  属性值 (Group 2):', match[2]);
  console.log('  匹配位置:', match.index);
  console.log('\n');
});

console.log('========================================');
console.log('解析器完整测试');
console.log('========================================\n');

const testInput = `¥ 100
固伤暴击等级 + 12 抗固爆 + 12`;

console.log('输入文本:');
console.log(testInput);
console.log('\n');

const result = parser.parse(testInput);

if (result) {
  console.log('✓ 解析成功');
  console.log('\n解析结果:');
  console.log('价格:', result.price);
  console.log('基础属性:', result.baseAttribute);
  console.log('附加属性:', result.additionalAttributes);
  console.log('错误信息:', parser.getErrors());
} else {
  console.log('❌ 解析失败');
  console.log('\n错误信息:');
  const errors = parser.getErrors();
  errors.forEach((error, index) => {
    console.log(`  ${index + 1}. ${error}`);
  });
}

console.log('\n========================================');
