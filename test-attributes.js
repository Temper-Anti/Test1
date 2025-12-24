import { SoulGemParser } from './src/parser/SoulGemParser.js';
import { attributeMapping } from './src/data/raceData.js';

const parser = new SoulGemParser();

console.log('========================================');
console.log('属性简写映射完整性测试');
console.log('========================================\n');

const expectedAttributes = [
  { fullName: '气血', shortName: '气血', key: 'hp' },
  { fullName: '防御', shortName: '防御', key: 'defense' },
  { fullName: '法术防御', shortName: '法防', key: 'magicDefense' },
  { fullName: '抗物理暴击等级', shortName: '抗物爆', key: 'antiCrit' },
  { fullName: '抗法术暴击等级', shortName: '抗法爆', key: 'antiMagicCrit' },
  { fullName: '抗固伤暴击等级', shortName: '抗固爆', key: 'antiFixedCrit' },
  { fullName: '抵抗封印等级', shortName: '抗封', key: 'antiSeal' },
  { fullName: '格挡值', shortName: '格挡', key: 'block' },
  { fullName: '气血回复效果', shortName: '气血回复', key: 'hpRecovery' },
  { fullName: '伤害', shortName: '伤害', key: 'attack' },
  { fullName: '速度', shortName: '速度', key: 'speed' },
  { fullName: '法术伤害', shortName: '法伤', key: 'magicAttack' },
  { fullName: '狂暴等级', shortName: '狂暴', key: 'frenzy' },
  { fullName: '物理暴击等级', shortName: '物爆', key: 'crit' },
  { fullName: '法术暴击等级', shortName: '法爆', key: 'magicCrit' },
  { fullName: '固伤暴击等级', shortName: '固爆', key: 'fixedCrit' },
  { fullName: '封印命中等级', shortName: '封印', key: 'sealHit' },
  { fullName: '法术伤害结果', shortName: '法伤结果', key: 'magicResult' },
  { fullName: '穿刺等级', shortName: '穿刺', key: 'pierce' },
  { fullName: '治疗能力', shortName: '治疗', key: 'heal' }
];

console.log('1. 检查属性映射配置');
console.log('----------------------------------------');
let mappingErrors = 0;
for (const attr of expectedAttributes) {
  const fullMapped = attributeMapping[attr.fullName];
  const shortMapped = attributeMapping[attr.shortName];
  
  if (!fullMapped) {
    console.log(`❌ 完整名称未映射: ${attr.fullName}`);
    mappingErrors++;
  } else if (fullMapped !== attr.key) {
    console.log(`❌ 完整名称映射错误: ${attr.fullName} -> ${fullMapped} (应为 ${attr.key})`);
    mappingErrors++;
  }
  
  if (!shortMapped) {
    console.log(`❌ 简写未映射: ${attr.shortName}`);
    mappingErrors++;
  } else if (shortMapped !== attr.key) {
    console.log(`❌ 简写映射错误: ${attr.shortName} -> ${shortMapped} (应为 ${attr.key})`);
    mappingErrors++;
  }
}

if (mappingErrors === 0) {
  console.log('✓ 所有属性映射配置正确\n');
} else {
  console.log(`\n发现 ${mappingErrors} 个映射错误\n`);
}

console.log('2. 测试解析器识别属性简写');
console.log('----------------------------------------');

const testCases = [
  {
    name: '测试固爆简写',
    input: `¥ 100\n固伤暴击等级 + 12 抗固爆 + 12`,
    expectedAttributes: ['fixedCrit', 'antiFixedCrit']
  },
  {
    name: '测试固爆简写（阳玉魄）',
    input: `¥ 100\n固伤暴击等级 + 6 固爆 + 6`,
    expectedAttributes: ['fixedCrit']
  },
  {
    name: '测试所有阳玉魄属性',
    input: `¥ 100\n伤害 + 6 速度 + 4.5 法伤 + 6 狂暴 + 4.5 物爆 + 6 法爆 + 6 固爆 + 6 封印 + 6 法伤结果 + 4.5 穿刺 + 6 治疗 + 4.5`,
    expectedAttributes: ['attack', 'speed', 'magicAttack', 'frenzy', 'crit', 'magicCrit', 'fixedCrit', 'sealHit', 'magicResult', 'pierce', 'heal']
  },
  {
    name: '测试所有阴玉魄属性',
    input: `¥ 100\n气血 + 42 防御 + 12 法防 + 12 抗物爆 + 12 抗法爆 + 12 抗固爆 + 12 抗封 + 12 格挡 + 12 气血回复 + 6`,
    expectedAttributes: ['hp', 'defense', 'magicDefense', 'antiCrit', 'antiMagicCrit', 'antiFixedCrit', 'antiSeal', 'block', 'hpRecovery']
  }
];

let parseErrors = 0;
for (const testCase of testCases) {
  console.log(`\n测试: ${testCase.name}`);
  const result = parser.parse(testCase.input);
  
  if (!result) {
    console.log(`❌ 解析失败`);
    console.log(`   错误: ${parser.getErrors().join(', ')}`);
    parseErrors++;
    continue;
  }
  
  const allAttributes = [result.baseAttribute, ...result.additionalAttributes].filter(a => a !== null);
  const foundKeys = allAttributes.map(a => a.key);
  
  const missingAttributes = testCase.expectedAttributes.filter(key => !foundKeys.includes(key));
  const extraAttributes = foundKeys.filter(key => !testCase.expectedAttributes.includes(key));
  
  if (missingAttributes.length > 0) {
    console.log(`❌ 缺少属性: ${missingAttributes.join(', ')}`);
    parseErrors++;
  }
  
  if (extraAttributes.length > 0) {
    console.log(`⚠️  额外属性: ${extraAttributes.join(', ')}`);
  }
  
  if (missingAttributes.length === 0 && extraAttributes.length === 0) {
    console.log(`✓ 解析成功，所有属性正确识别`);
    console.log(`   识别的属性: ${foundKeys.join(', ')}`);
  }
  
  if (parser.getErrors().length > 0) {
    console.log(`⚠️  警告: ${parser.getErrors().join(', ')}`);
  }
}

console.log('\n========================================');
console.log('测试总结');
console.log('========================================');
console.log(`映射配置错误: ${mappingErrors}`);
console.log(`解析错误: ${parseErrors}`);
console.log(`总错误数: ${mappingErrors + parseErrors}`);

if (mappingErrors === 0 && parseErrors === 0) {
  console.log('\n✓ 所有测试通过！');
} else {
  console.log('\n❌ 存在错误，需要修复');
  process.exit(1);
}
