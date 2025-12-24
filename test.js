import { SoulGemParser } from './src/parser/SoulGemParser.js';
import { SoulGemCalculator } from './src/calculator/SoulGemCalculator.js';
import { SoulGemAnalyzerAPI } from './src/api/SoulGemAnalyzerAPI.js';

console.log('=== 上古玉魄属性分析器测试 ===\n');

const parser = new SoulGemParser();
const calculator = new SoulGemCalculator();
const api = new SoulGemAnalyzerAPI();

console.log('1. 测试文本解析功能');
console.log('-------------------');

const testInput1 = `內蒙区-雄鹰岭
气血 +68
防御 +10
抗法暴 +19
¥65`;

const result1 = parser.parse(testInput1);
console.log('测试输入1:', testInput1);
console.log('解析结果:', JSON.stringify(result1, null, 2));
console.log('解析状态:', result1 ? '成功' : '失败');
if (!result1) {
  console.log('错误信息:', parser.getErrors());
}
console.log();

const testInput2 = `灵尘等级0[+1]
伤害 +25
速度 +18
¥80`;

const result2 = parser.parse(testInput2);
console.log('测试输入2:', testInput2);
console.log('解析结果:', JSON.stringify(result2, null, 2));
console.log('解析状态:', result2 ? '成功' : '失败');
if (!result2) {
  console.log('错误信息:', parser.getErrors());
}
console.log();

console.log('2. 测试核心计算功能');
console.log('-------------------');

if (result1) {
  const calcResult1 = calculator.calculateGemValue('human', 'yin', result1);
  console.log('人族计算结果 (玉魄·阴):');
  console.log(JSON.stringify(calcResult1, null, 2));
  console.log();

  const calcResult2 = calculator.calculateGemValue('immortal', 'yin', result1);
  console.log('仙族计算结果 (玉魄·阴):');
  console.log(JSON.stringify(calcResult2, null, 2));
  console.log();

  const calcResult3 = calculator.calculateGemValue('demon', 'yin', result1);
  console.log('魔族计算结果 (玉魄·阴):');
  console.log(JSON.stringify(calcResult3, null, 2));
  console.log();
}

if (result2) {
  const calcResult4 = calculator.calculateGemValue('human', 'yang', result2);
  console.log('人族计算结果 (玉魄·阳):');
  console.log(JSON.stringify(calcResult4, null, 2));
  console.log();
}

console.log('3. 测试API接口功能');
console.log('-------------------');

const apiResult1 = api.analyze(testInput1, { raceType: 'human', gemType: 'yin' });
console.log('API分析结果1:', JSON.stringify(apiResult1, null, 2));
console.log();

const apiResult2 = api.analyze(testInput2, { raceType: 'all', gemType: 'yang' });
console.log('API分析结果2 (全部种族):', JSON.stringify(apiResult2, null, 2));
console.log();

console.log('4. 测试批量分析功能');
console.log('-------------------');

const batchResult = api.batchAnalyze([testInput1, testInput2], { raceType: 'human', gemType: 'yin' });
console.log('批量分析结果:', JSON.stringify(batchResult, null, 2));
console.log();

console.log('5. 测试对比功能');
console.log('-------------------');

if (apiResult1.success && apiResult1.results.length > 0) {
  const comparison = api.compareGems(apiResult1.results);
  console.log('性价比对比:', JSON.stringify(comparison, null, 2));
  console.log();

  const bestGem = api.getBestValueGem(apiResult1.results);
  console.log('最佳性价比玉魄:', JSON.stringify(bestGem, null, 2));
  console.log();
}

console.log('=== 测试完成 ===');
