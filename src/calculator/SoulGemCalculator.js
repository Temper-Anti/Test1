import { raceData, soulGemData, convertibleAttributes } from '../data/raceData.js';

export class SoulGemCalculator {
  constructor() {
    this.raceData = raceData;
    this.soulGemData = soulGemData;
  }

  calculateAttributePoints(raceType, attributeKey, attributeValue) {
    const race = this.raceData[raceType];
    if (!race) {
      throw new Error(`未知种族类型: ${raceType}`);
    }

    const mappedKey = this.getAttributeKey(attributeKey);
    if (!mappedKey) {
      return { convertible: false, value: 0, attributePoints: 0 };
    }

    let conversionRate = 0;
    let attributeName = '';

    for (const [attrType, attrData] of Object.entries(race.attributes)) {
      if (attrData[mappedKey] && attrData[mappedKey] > 0) {
        conversionRate = attrData[mappedKey];
        attributeName = attrData.name;
        break;
      }
    }

    if (conversionRate === 0) {
      return { convertible: false, value: 0, attributePoints: 0 };
    }

    const attributePoints = attributeValue / conversionRate;

    return {
      convertible: true,
      attributeName,
      attributePoints: Math.round(attributePoints * 100) / 100,
      conversionRate
    };
  }

  getAttributeKey(attributeKey) {
    const keyMap = {
      'hp': 'hp',
      'defense': 'defense',
      'magicDefense': 'spirit',
      'attack': 'attack',
      'speed': 'speed',
      'magicAttack': 'spirit',
      'frenzy': null,
      'crit': null,
      'magicCrit': null,
      'fixedCrit': null,
      'sealHit': null,
      'magicResult': null,
      'pierce': null,
      'heal': null,
      'antiCrit': null,
      'antiMagicCrit': null,
      'antiFixedCrit': null,
      'antiSeal': null,
      'block': null,
      'hpRecovery': null
    };
    return keyMap[attributeKey] !== undefined ? keyMap[attributeKey] : null;
  }

  calculateGemValue(raceType, gemType, parsedData) {
    const result = {
      race: raceType,
      raceName: this.raceData[raceType].name,
      gemType: gemType,
      gemName: this.soulGemData[gemType].name,
      baseAttribute: null,
      additionalAttributes: [],
      totalAttributePoints: 0,
      price: parsedData.price,
      pricePerPoint: 0,
      dustLevel: parsedData.dustLevel
    };

    if (parsedData.baseAttribute) {
      const baseCalc = this.calculateAttributePoints(
        raceType,
        parsedData.baseAttribute.key,
        parsedData.baseAttribute.value
      );
      
      result.baseAttribute = {
        ...parsedData.baseAttribute,
        ...baseCalc
      };

      if (baseCalc.convertible) {
        result.totalAttributePoints += baseCalc.attributePoints;
      }
    }

    for (const attr of parsedData.additionalAttributes) {
      const attrCalc = this.calculateAttributePoints(
        raceType,
        attr.key,
        attr.value
      );

      const additionalAttr = {
        ...attr,
        ...attrCalc
      };

      result.additionalAttributes.push(additionalAttr);

      if (attrCalc.convertible) {
        result.totalAttributePoints += attrCalc.attributePoints;
      }
    }

    if (result.price > 0 && result.totalAttributePoints > 0) {
      result.pricePerPoint = Math.round((result.price / result.totalAttributePoints) * 100) / 100;
    }

    return result;
  }

  calculateForAllRaces(gemType, parsedData) {
    const results = [];
    const raceTypes = ['human', 'immortal', 'demon'];

    for (const raceType of raceTypes) {
      const result = this.calculateGemValue(raceType, gemType, parsedData);
      results.push(result);
    }

    return results;
  }

  compareGems(gemsData) {
    const comparison = gemsData.map(gem => ({
      ...gem,
      rank: 0
    }));

    comparison.sort((a, b) => a.pricePerPoint - b.pricePerPoint);

    comparison.forEach((gem, index) => {
      gem.rank = index + 1;
    });

    return comparison;
  }

  getBestValueGem(gemsData) {
    if (gemsData.length === 0) return null;

    let bestGem = gemsData[0];
    for (const gem of gemsData) {
      if (gem.pricePerPoint > 0 && 
          (bestGem.pricePerPoint === 0 || gem.pricePerPoint < bestGem.pricePerPoint)) {
        bestGem = gem;
      }
    }

    return bestGem;
  }

  calculateExpectedValue(gemType, dustLevel, attributeKey, attributeValue) {
    const gemData = this.soulGemData[gemType];
    if (!gemData) {
      throw new Error(`未知玉魄类型: ${gemType}`);
    }

    const attrData = gemData.attributes[attributeKey];
    if (!attrData) {
      throw new Error(`未知属性: ${attributeKey}`);
    }

    const expectedValue = attrData.valuePerLevel * dustLevel;
    const difference = attributeValue - expectedValue;

    return {
      expectedValue,
      actualValue: attributeValue,
      difference: Math.round(difference * 100) / 100,
      isHigher: difference > 0
    };
  }
}
