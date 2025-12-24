import { SoulGemParser } from './src/parser/SoulGemParser.js';

const parser = new SoulGemParser();

console.log('Testing parser...\n');

const input1 = `上古玉魄·阴
內蒙区-雄鹰岭
格挡 +16
¥ 255
气血 +52 法防 +12
4小时前`;

console.log('Test 1: 上古玉魄·阴');
const result1 = parser.parse(input1);
console.log('Result:', JSON.stringify(result1, null, 2));
console.log('Errors:', parser.getErrors());
console.log('\n');

const input2 = `上古玉魄·阳
伤害 +6 速度 +4.5
¥ 7,500
法术伤害 +6`;

console.log('Test 2: 上古玉魄·阳');
const result2 = parser.parse(input2);
console.log('Result:', JSON.stringify(result2, null, 2));
console.log('Errors:', parser.getErrors());
console.log('\n');

const input3 = `法防 +17 灵尘等级0[+1]
¥7，500
法防 +15 气血 +51 法伤化劲 +2.1%`;

console.log('Test 3: 包含百分比');
const result3 = parser.parse(input3);
console.log('Result:', JSON.stringify(result3, null, 2));
console.log('Errors:', parser.getErrors());
console.log('\n');
