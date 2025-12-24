import { SoulGemParser } from '../parser/SoulGemParser.js';
import { SoulGemCalculator } from '../calculator/SoulGemCalculator.js';
import { soulGemEffects } from '../data/raceData.js';

export class SoulGemAnalyzerAPI {
  constructor() {
    this.parser = new SoulGemParser();
    this.calculator = new SoulGemCalculator();
  }

  analyze(inputText, options = {}) {
    let { raceType = 'human', gemType = 'yang', calculateAllRaces = false } = options;

    if (raceType === 'all') {
      calculateAllRaces = true;
      raceType = 'human';
    }

    const parsedData = this.parser.parse(inputText);
    if (!parsedData) {
      return {
        success: false,
        errors: this.parser.getErrors()
      };
    }

    let results;
    if (calculateAllRaces) {
      results = this.calculator.calculateForAllRaces(gemType, parsedData);
    } else {
      results = [this.calculator.calculateGemValue(raceType, gemType, parsedData)];
    }

    return {
      success: true,
      parsedData,
      results
    };
  }

  parse(inputText) {
    return this.parser.parse(inputText);
  }

  validateInput(inputText) {
    return this.parser.validateInput(inputText);
  }

  calculate(raceType, gemType, parsedData) {
    return this.calculator.calculateGemValue(raceType, gemType, parsedData);
  }

  calculateForAllRaces(gemType, parsedData) {
    return this.calculator.calculateForAllRaces(gemType, parsedData);
  }

  compareGems(gemsData) {
    return this.calculator.compareGems(gemsData);
  }

  getBestValueGem(gemsData) {
    return this.calculator.getBestValueGem(gemsData);
  }

  getRaceData(raceType) {
    return this.calculator.raceData[raceType];
  }

  getAllRaceData() {
    return this.calculator.raceData;
  }

  getSoulGemData(gemType) {
    return this.calculator.soulGemData[gemType];
  }

  getAllSoulGemData() {
    return this.calculator.soulGemData;
  }

  getSoulGemEffects() {
    return soulGemEffects;
  }

  getEffectDetails(effectKey) {
    return soulGemEffects[effectKey];
  }

  batchAnalyze(inputTexts, options = {}) {
    const results = [];
    const errors = [];

    inputTexts.forEach((inputText, index) => {
      const result = this.analyze(inputText, options);
      if (result.success) {
        results.push({
          index,
          ...result
        });
      } else {
        errors.push({
          index,
          errors: result.errors
        });
      }
    });

    return {
      success: results.length > 0,
      results,
      errors
    };
  }

  getConversionTable(raceType) {
    const race = this.calculator.raceData[raceType];
    if (!race) {
      throw new Error(`未知种族类型: ${raceType}`);
    }

    const table = [];
    for (const [attrType, attrData] of Object.entries(race.attributes)) {
      const conversions = [];
      for (const [attrKey, attrValue] of Object.entries(attrData)) {
        if (attrKey !== 'name' && attrValue > 0) {
          const attrName = this.getAttributeDisplayName(attrKey);
          conversions.push({
            attribute: attrName,
            key: attrKey,
            valuePerPoint: attrValue,
            pointsPerUnit: Math.round((1 / attrValue) * 10000) / 10000
          });
        }
      }
      table.push({
        attributeType: attrData.name,
        conversions
      });
    }

    return table;
  }

  getAttributeDisplayName(key) {
    const names = {
      hp: '气血',
      mp: '魔法',
      attack: '伤害',
      defense: '防御',
      speed: '速度',
      spirit: '灵力',
      dodge: '躲避',
      magicAttack: '法术伤害',
      magicDefense: '法术防御'
    };
    return names[key] || key;
  }

  exportResults(results, format = 'json') {
    if (format === 'json') {
      return JSON.stringify(results, null, 2);
    } else if (format === 'csv') {
      return this.exportToCSV(results);
    } else {
      throw new Error(`不支持的导出格式: ${format}`);
    }
  }

  exportToCSV(results) {
    const headers = ['种族', '玉魄类型', '价格', '总属性点', '价格/属性点', '灵尘等级'];
    const rows = results.map(r => [
      r.raceName,
      r.gemName,
      r.price,
      r.totalAttributePoints.toFixed(2),
      r.pricePerPoint.toFixed(2),
      r.dustLevel
    ]);

    return [headers, ...rows].map(row => row.join(',')).join('\n');
  }
}

export default SoulGemAnalyzerAPI;
