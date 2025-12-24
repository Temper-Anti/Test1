import { attributeMapping } from '../data/raceData.js';

export class SoulGemParser {
  constructor() {
    this.errors = [];
  }

  parse(inputText) {
    this.errors = [];
    
    if (!inputText || inputText.trim() === '') {
      this.errors.push('输入内容为空');
      return null;
    }

    const lines = inputText.trim().split('\n');
    const result = {
      server: null,
      gemType: null,
      baseAttribute: null,
      baseAttributeValue: 0,
      price: null,
      dustLevel: 0,
      additionalAttributes: [],
      effects: []
    };

    for (let line of lines) {
      line = line.trim();
      if (!line) continue;

      if (this.parseGemType(line, result)) continue;
      if (this.parseServer(line, result)) continue;
      this.parsePrice(line, result);
      this.parseDustLevel(line, result);
      this.parseAttributes(line, result);
      this.parseEffects(line, result);
    }

    if (result.price === null) {
      this.errors.push('未找到价格信息');
    }

    if (result.baseAttribute === null && result.additionalAttributes.length === 0) {
      this.errors.push('未找到任何属性信息');
    }

    return this.errors.length === 0 ? result : null;
  }

  parseGemType(line, result) {
    if (line.includes('上古玉魄')) {
      if (line.includes('阳')) {
        result.gemType = 'yang';
        return true;
      } else if (line.includes('阴')) {
        result.gemType = 'yin';
        return true;
      }
    }
    return false;
  }

  parseServer(line, result) {
    if (line.includes('-') && (line.includes('区') || line.includes('服'))) {
      result.server = line;
      return true;
    }
    return false;
  }

  parsePrice(line, result) {
    let priceMatch = line.match(/[¥￥$]\s*([\d，,]+(?:\.\d+)?)/);
    if (priceMatch) {
      const priceStr = priceMatch[1].replace(/[，,]/g, '');
      result.price = parseFloat(priceStr);
      return true;
    }
    return false;
  }

  parseDustLevel(line, result) {
    const dustMatch = line.match(/灵尘等级(\d+)\[(\+)\1\]/);
    if (dustMatch) {
      const baseLevel = parseInt(dustMatch[1]);
      const bonusMatch = line.match(/\[(\+)\]/);
      if (bonusMatch) {
        const bonus = bonusMatch[1].length;
        result.dustLevel = baseLevel + bonus;
      } else {
        result.dustLevel = baseLevel;
      }
      return true;
    }

    const simpleDustMatch = line.match(/灵尘等级(\d+)/);
    if (simpleDustMatch) {
      result.dustLevel = parseInt(simpleDustMatch[1]);
      return true;
    }

    return false;
  }

  parseAttributes(line, result) {
    const attrMatches = line.matchAll(/([\u4e00-\u9fa5a-zA-Z]+)\s*[+-]\s*(\d+(?:\.\d+)?%?)/g);
    let found = false;

    for (const match of attrMatches) {
      const attrName = match[1].trim();
      
      if (attrName === '灵尘等级') {
        continue;
      }
      
      let attrValueStr = match[2];
      const isPercentage = attrValueStr.includes('%');
      
      const attrValue = parseFloat(attrValueStr.replace('%', ''));

      const mappedAttr = attributeMapping[attrName];
      if (!mappedAttr) {
        this.errors.push(`未知属性: ${attrName}`);
        continue;
      }

      const attrData = {
        name: attrName,
        key: mappedAttr,
        value: attrValue,
        isPercentage: isPercentage
      };

      if (result.baseAttribute === null) {
        result.baseAttribute = attrData;
        result.baseAttributeValue = attrValue;
      } else {
        result.additionalAttributes.push(attrData);
      }

      found = true;
    }

    return found;
  }

  parseEffects(line, result) {
    const effectNames = ['奇袭法术', '物伤化劲', '固伤化劲', '坚固无痕', '坚如磐石'];
    
    for (const effectName of effectNames) {
      if (line.includes(effectName)) {
        const mappedEffect = attributeMapping[effectName];
        if (mappedEffect && !result.effects.includes(mappedEffect)) {
          result.effects.push(mappedEffect);
        }
      }
    }
  }

  getErrors() {
    return this.errors;
  }

  validateInput(inputText) {
    this.errors = [];
    
    if (!inputText || inputText.trim() === '') {
      this.errors.push('输入内容不能为空');
      return false;
    }

    const lines = inputText.trim().split('\n');
    let hasPrice = false;
    let hasAttribute = false;

    for (let line of lines) {
      line = line.trim();
      if (!line) continue;

      if (line.match(/[¥￥]\s*\d/)) {
        hasPrice = true;
      }

      if (line.match(/[^\d]+\s*[+-]?\d/)) {
        hasAttribute = true;
      }
    }

    if (!hasPrice) {
      this.errors.push('请提供价格信息（格式：¥65）');
    }

    if (!hasAttribute) {
      this.errors.push('请提供至少一个属性信息');
    }

    return this.errors.length === 0;
  }
}
