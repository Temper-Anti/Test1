export const raceData = {
  human: {
    name: '人族',
    description: '属性成长中庸，无专长，也无缺陷',
    attributes: {
      constitution: {
        name: '体质',
        hp: 5,
        speed: 0.1,
        spirit: 0.3
      },
      magic: {
        name: '魔力',
        mp: 3,
        spirit: 0.7
      },
      strength: {
        name: '力量',
        attack: 0.66,
        speed: 0.1,
        spirit: 0.4
      },
      agility: {
        name: '敏捷',
        speed: 0.7,
        dodge: 1,
        spirit: 0
      },
      endurance: {
        name: '耐力',
        defense: 1.5,
        speed: 0.1,
        spirit: 0.2
      }
    }
  },
  immortal: {
    name: '仙族',
    description: '魔、耐成长高，体质成长低',
    attributes: {
      constitution: {
        name: '体质',
        hp: 4.5,
        speed: 0.1,
        spirit: 0.3
      },
      magic: {
        name: '魔力',
        mp: 3.5,
        spirit: 0.7
      },
      strength: {
        name: '力量',
        attack: 0.56,
        speed: 0.1,
        spirit: 0.4
      },
      agility: {
        name: '敏捷',
        speed: 0.7,
        dodge: 1,
        spirit: 0
      },
      endurance: {
        name: '耐力',
        defense: 1.6,
        speed: 0.1,
        spirit: 0.2
      }
    }
  },
  demon: {
    name: '魔族',
    description: '体、力成长高，耐力成长低',
    attributes: {
      constitution: {
        name: '体质',
        hp: 6,
        speed: 0.1,
        spirit: 0.3
      },
      magic: {
        name: '魔力',
        mp: 2.5,
        spirit: 0.7
      },
      strength: {
        name: '力量',
        attack: 0.76,
        speed: 0.1,
        spirit: 0.4
      },
      agility: {
        name: '敏捷',
        speed: 0.7,
        dodge: 1,
        spirit: 0
      },
      endurance: {
        name: '耐力',
        defense: 1.4,
        speed: 0.1,
        spirit: 0.2
      }
    }
  }
};

export const soulGemData = {
  yang: {
    name: '上古玉魄·阳',
    type: 'offense',
    attributes: {
      attack: { name: '伤害', valuePerLevel: 6 },
      speed: { name: '速度', valuePerLevel: 4.5 },
      magicAttack: { name: '法术伤害', valuePerLevel: 6 },
      frenzy: { name: '狂暴等级', valuePerLevel: 4.5 },
      crit: { name: '物理暴击等级', valuePerLevel: 6 },
      magicCrit: { name: '法术暴击等级', valuePerLevel: 6 },
      fixedCrit: { name: '固伤暴击等级', valuePerLevel: 6 },
      sealHit: { name: '封印命中等级', valuePerLevel: 6 },
      magicResult: { name: '法术伤害结果', valuePerLevel: 4.5 },
      pierce: { name: '穿刺等级', valuePerLevel: 6 },
      heal: { name: '治疗能力', valuePerLevel: 4.5 }
    }
  },
  yin: {
    name: '上古玉魄·阴',
    type: 'defense',
    attributes: {
      hp: { name: '气血', valuePerLevel: 42 },
      defense: { name: '防御', valuePerLevel: 12 },
      magicDefense: { name: '法术防御', valuePerLevel: 12 },
      antiCrit: { name: '抗物理暴击等级', valuePerLevel: 12 },
      antiMagicCrit: { name: '抗法术暴击等级', valuePerLevel: 12 },
      antiFixedCrit: { name: '抗固伤暴击等级', valuePerLevel: 12 },
      antiSeal: { name: '抵抗封印等级', valuePerLevel: 12 },
      block: { name: '格挡值', valuePerLevel: 12 },
      hpRecovery: { name: '气血回复效果', valuePerLevel: 6 }
    }
  }
};

export const soulGemEffects = {
  surpriseAttack: {
    name: '奇袭法术',
    description: '回合开始时，有几率触发奇袭法术（使用"奇袭"指令释放法术）'
  },
  physicalDamageReduction: {
    name: '物伤化劲',
    description: '受到所有物理伤害降低一定百分比'
  },
  magicDamageReduction: {
    name: '法伤化劲',
    description: '受到所有法术伤害降低一定百分比'
  },
  fixedDamageReduction: {
    name: '固伤化劲',
    description: '受到所有固定伤害降低一定百分比'
  },
  durabilityReduction: {
    name: '坚固无痕',
    description: '上古玉魄耐久度消耗速度降低一定百分比'
  },
  shieldBonus: {
    name: '坚如磐石',
    description: '护盾值上限提高一定百分比'
  }
};

export const attributeMapping = {
  '气血': 'hp',
  '防御': 'defense',
  '法术防御': 'magicDefense',
  '法防': 'magicDefense',
  '伤害': 'attack',
  '速度': 'speed',
  '法术伤害': 'magicAttack',
  '法伤': 'magicAttack',
  '法术伤害结果': 'magicResult',
  '法伤结果': 'magicResult',
  '法伤化劲': 'magicResult',
  '狂暴等级': 'frenzy',
  '狂暴': 'frenzy',
  '物理暴击等级': 'crit',
  '物暴': 'crit',
  '物爆': 'crit',
  '法术暴击等级': 'magicCrit',
  '法暴': 'magicCrit',
  '法爆': 'magicCrit',
  '固伤暴击等级': 'fixedCrit',
  '固爆': 'fixedCrit',
  '封印命中等级': 'sealHit',
  '封印': 'sealHit',
  '穿刺等级': 'pierce',
  '穿刺': 'pierce',
  '治疗能力': 'heal',
  '治疗': 'heal',
  '抗物理暴击等级': 'antiCrit',
  '抗物爆': 'antiCrit',
  '抗法术暴击等级': 'antiMagicCrit',
  '抗法暴': 'antiMagicCrit',
  '抗法爆': 'antiMagicCrit',
  '抗固伤暴击等级': 'antiFixedCrit',
  '抗固爆': 'antiFixedCrit',
  '抵抗封印等级': 'antiSeal',
  '抗封': 'antiSeal',
  '格挡值': 'block',
  '格挡': 'block',
  '气血回复效果': 'hpRecovery',
  '气血回复': 'hpRecovery',
  '奇袭法术': 'surpriseAttack',
  '物伤化劲': 'physicalDamageReduction',
  '固伤化劲': 'fixedDamageReduction',
  '坚固无痕': 'durabilityReduction',
  '坚如磐石': 'shieldBonus'
};

export const convertibleAttributes = [
  'hp', 'defense', 'magicDefense', 'attack', 'speed', 'magicAttack'
];
