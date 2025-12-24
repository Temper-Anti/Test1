import { SoulGemParser } from './src/parser/SoulGemParser.js';
import { SoulGemCalculator } from './src/calculator/SoulGemCalculator.js';
import { SoulGemAnalyzerAPI } from './src/api/SoulGemAnalyzerAPI.js';
import { raceData } from './src/data/raceData.js';

console.log('========================================');
console.log('上古玉魄属性分析系统 - 回归测试');
console.log('========================================\n');

const parser = new SoulGemParser();
const calculator = new SoulGemCalculator(raceData);
const api = new SoulGemAnalyzerAPI();

let totalTests = 0;
let passedTests = 0;
let failedTests = 0;

function test(description, fn) {
  totalTests++;
  try {
    fn();
    console.log(`✓ ${description}`);
    passedTests++;
  } catch (error) {
    console.log(`✗ ${description}`);
    console.log(`  Error: ${error.message}`);
    failedTests++;
  }
}

function assertEqual(actual, expected, message) {
  if (actual !== expected) {
    throw new Error(`${message}\n  Expected: ${expected}\n  Actual: ${actual}`);
  }
}

function assertTrue(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

console.log('1. 测试属性解析功能');
console.log('----------------------------------------');

test('解析上古玉魄·阴基础属性', () => {
  const input = `上古玉魄·阴
內蒙区-雄鹰岭
格挡 +16
¥ 255
气血 +52 法防 +12
4小时前`;
  
  const result = parser.parse(input);
  assertTrue(result !== null, '解析结果不应为空');
  assertEqual(result.price, 255, '价格应为255');
  assertEqual(result.gemType, 'yin', '玉魄类型应为阴');
  assertTrue(result.baseAttribute !== null, '应有基础属性');
  assertTrue(result.additionalAttributes.length >= 2, '至少应有2个附加属性');
});

test('解析上古玉魄·阳基础属性', () => {
  const input = `上古玉魄·阳
伤害 +6 速度 +4.5
¥ 7,500
法术伤害 +6`;
  
  const result = parser.parse(input);
  assertTrue(result !== null, '解析结果不应为空');
  assertEqual(result.price, 7500, '价格应为7500');
  assertEqual(result.gemType, 'yang', '玉魄类型应为阳');
});

test('解析包含百分比的属性', () => {
  const input = `法防 +17 灵尘等级0[+1]
¥7，500
法防 +15 气血 +51 法伤化劲 +2.1%`;
  
  const result = parser.parse(input);
  assertTrue(result !== null, '解析结果不应为空');
  assertEqual(result.price, 7500, '价格应为7500');
  
  const allAttributes = [result.baseAttribute, ...result.additionalAttributes];
  const magicResultAttr = allAttributes.find(a => a.key === 'magicResult');
  assertTrue(magicResultAttr !== undefined, '应找到法伤化劲属性');
  assertTrue(magicResultAttr.isPercentage, '法伤化劲应为百分比属性');
});

test('解析所有已知属性', () => {
  const testCases = [
    { name: '气血', input: '气血 +42', expectedKey: 'hp' },
    { name: '防御', input: '防御 +12', expectedKey: 'defense' },
    { name: '法防', input: '法防 +12', expectedKey: 'magicDefense' },
    { name: '法术防御', input: '法术防御 +12', expectedKey: 'magicDefense' },
    { name: '抗物爆', input: '抗物爆 +12', expectedKey: 'antiCrit' },
    { name: '抗法爆', input: '抗法爆 +12', expectedKey: 'antiMagicCrit' },
    { name: '抗固爆', input: '抗固爆 +12', expectedKey: 'antiFixedCrit' },
    { name: '抗封', input: '抗封 +12', expectedKey: 'antiSeal' },
    { name: '格挡', input: '格挡 +12', expectedKey: 'block' },
    { name: '气血回复', input: '气血回复 +6', expectedKey: 'hpRecovery' },
    { name: '伤害', input: '伤害 +6', expectedKey: 'attack' },
    { name: '速度', input: '速度 +4.5', expectedKey: 'speed' },
    { name: '法伤', input: '法伤 +6', expectedKey: 'magicAttack' },
    { name: '法术伤害', input: '法术伤害 +6', expectedKey: 'magicAttack' },
    { name: '狂暴', input: '狂暴 +4.5', expectedKey: 'frenzy' },
    { name: '物爆', input: '物爆 +6', expectedKey: 'crit' },
    { name: '法爆', input: '法爆 +6', expectedKey: 'magicCrit' },
    { name: '固爆', input: '固爆 +6', expectedKey: 'fixedCrit' },
    { name: '封印', input: '封印 +6', expectedKey: 'sealHit' },
    { name: '法伤结果', input: '法伤结果 +4.5', expectedKey: 'magicResult' },
    { name: '法术伤害结果', input: '法术伤害结果 +4.5', expectedKey: 'magicResult' },
    { name: '穿刺', input: '穿刺 +6', expectedKey: 'pierce' },
    { name: '治疗', input: '治疗 +4.5', expectedKey: 'heal' }
  ];

  testCases.forEach(tc => {
    const input = `¥ 100\n${tc.input}`;
    const result = parser.parse(input);
    assertTrue(result !== null, `${tc.name}解析结果不应为空`);
    const allAttributes = [result.baseAttribute, ...result.additionalAttributes];
    const attr = allAttributes.find(a => a.key === tc.expectedKey);
    assertTrue(attr !== undefined, `${tc.name}应映射到${tc.expectedKey}`);
  });
});

console.log('\n2. 测试计算功能');
console.log('----------------------------------------');

test('计算人族气血属性点数', () => {
  const result = calculator.calculateAttributePoints('human', 'hp', 42);
  assertTrue(result.convertible, '气血应该是可转换的');
  assertTrue(result.attributePoints > 0, '属性点数应大于0');
  assertEqual(result.attributeName, '体质', '属性名称应为体质');
});

test('计算人族防御属性点数', () => {
  const result = calculator.calculateAttributePoints('human', 'defense', 12);
  assertTrue(result.convertible, '防御应该是可转换的');
  assertTrue(result.attributePoints > 0, '属性点数应大于0');
});

test('计算仙族法术防御属性点数', () => {
  const result = calculator.calculateAttributePoints('immortal', 'magicDefense', 12);
  assertTrue(result.convertible, '法术防御应该是可转换的');
  assertTrue(result.attributePoints > 0, '属性点数应大于0');
});

test('计算魔族攻击属性点数', () => {
  const result = calculator.calculateAttributePoints('demon', 'attack', 6);
  assertTrue(result.convertible, '攻击应该是可转换的');
  assertTrue(result.attributePoints > 0, '属性点数应大于0');
});

test('非可转换属性应返回正确结果', () => {
  const nonConvertibleAttrs = ['frenzy', 'crit', 'magicCrit', 'fixedCrit', 'sealHit', 'magicResult', 'pierce', 'heal', 'antiCrit', 'antiMagicCrit', 'antiFixedCrit', 'antiSeal', 'block', 'hpRecovery'];
  
  nonConvertibleAttrs.forEach(attrKey => {
    const result = calculator.calculateAttributePoints('human', attrKey, 10);
    assertTrue(!result.convertible, `${attrKey}应该是不可转换的`);
    assertEqual(result.attributePoints, 0, `${attrKey}的属性点数应为0`);
  });
});

test('计算玉魄总价值', () => {
  const parsedData = {
    gemType: 'yin',
    baseAttribute: { key: 'hp', value: 42, name: '气血' },
    additionalAttributes: [
      { key: 'defense', value: 12, name: '防御' },
      { key: 'magicDefense', value: 12, name: '法术防御' }
    ],
    price: 255,
    dustLevel: 0
  };
  
  const result = calculator.calculateGemValue('human', 'yin', parsedData);
  assertTrue(result.totalAttributePoints > 0, '总属性点数应大于0');
  assertTrue(result.pricePerPoint > 0, '每点价格应大于0');
});

console.log('\n3. 测试API接口');
console.log('----------------------------------------');

test('API分析单个玉魄', () => {
  const input = `上古玉魄·阴
格挡 +16
¥ 255
气血 +52 法防 +12`;
  
  const result = api.analyze(input, { raceType: 'human', gemType: 'yin' });
  assertTrue(result.success, '分析应该成功');
  assertTrue(result.results !== null && result.results.length > 0, '分析结果不应为空');
  assertTrue(result.results[0].totalAttributePoints > 0, '总属性点数应大于0');
});

test('API批量分析多个玉魄', () => {
  const inputs = [
    `上古玉魄·阴\n格挡 +16\n¥ 255\n气血 +52 法防 +12`,
    `上古玉魄·阴\n格挡 +16\n¥ 300\n气血 +50 法防 +10`
  ];
  
  const result = api.batchAnalyze(inputs, { raceType: 'human', gemType: 'yin' });
  assertTrue(result.success, '批量分析应该成功');
  assertTrue(result.results.length === 2, '应返回2个结果');
});

test('API比较玉魄性价比', () => {
  const gemsData = [
    { price: 255, totalAttributePoints: 100, pricePerPoint: 2.55 },
    { price: 300, totalAttributePoints: 100, pricePerPoint: 3.0 }
  ];
  
  const comparison = api.compareGems(gemsData);
  assertTrue(comparison.length > 0, '应返回比较结果');
  assertEqual(comparison[0].price, 255, '价格较低的应为第一');
  assertEqual(comparison[0].rank, 1, '排名第一');
});

test('API自动检测玉魄类型', () => {
  const input = `上古玉魄·阳
伤害 +6 速度 +4.5
¥ 7,500
法术伤害 +6`;
  
  const result = api.analyze(input, { raceType: 'human' });
  assertTrue(result.success, '分析应该成功');
  assertTrue(result.parsedData !== null, '解析数据不应为空');
  assertEqual(result.parsedData.gemType, 'yang', '应检测到阳类型');
});

console.log('\n4. 测试边界情况');
console.log('----------------------------------------');

test('处理空输入', () => {
  const result = parser.parse('');
  assertTrue(result === null, '空输入应返回null');
});

test('处理缺少价格的输入', () => {
  const input = `上古玉魄·阴
格挡 +16
气血 +52 法防 +12`;
  
  const result = parser.parse(input);
  assertTrue(result === null, '缺少价格应返回null');
});

test('处理未知属性', () => {
  const input = `上古玉魄·阴
未知属性 +100
¥ 255`;
  
  const result = parser.parse(input);
  const errors = parser.getErrors();
  assertTrue(errors.length > 0, '应有错误信息');
});

test('处理多种价格格式', () => {
  const priceFormats = [
    { input: '¥ 255', expected: 255 },
    { input: '¥255', expected: 255 },
    { input: '¥ 7,500', expected: 7500 },
    { input: '¥7，500', expected: 7500 }
  ];
  
  priceFormats.forEach(pf => {
    const input = `上古玉魄·阴\n${pf.input}\n气血 +42`;
    const result = parser.parse(input);
    assertTrue(result !== null, `${pf.input}解析结果不应为空`);
    assertEqual(result.price, pf.expected, `${pf.input}价格应为${pf.expected}`);
  });
});

test('处理全部种族分析', () => {
  const input = `上古玉魄·阴
格挡 +16
¥ 255
气血 +52 法防 +12`;
  
  const result = api.batchAnalyze([input], { raceType: 'all', gemType: 'yin' });
  assertTrue(result.success, '批量分析应该成功');
  assertTrue(result.results.length > 0, '应返回结果');
});

console.log('\n========================================');
console.log('测试总结');
console.log('========================================');
console.log(`总测试数: ${totalTests}`);
console.log(`通过: ${passedTests}`);
console.log(`失败: ${failedTests}`);
console.log(`通过率: ${((passedTests / totalTests) * 100).toFixed(2)}%`);
console.log('========================================');

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log('✓ 所有测试通过！');
  process.exit(0);
}
