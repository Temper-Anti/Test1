import { SoulGemAnalyzerAPI } from '../src/api/SoulGemAnalyzerAPI.js';

const api = new SoulGemAnalyzerAPI();
let gemCount = 1;

window.addGemInput = function() {
  const container = document.getElementById('gemInputs');
  const index = gemCount;
  gemCount++;

  const gemItem = document.createElement('div');
  gemItem.className = 'gem-input-item';
  gemItem.dataset.index = index;
  gemItem.innerHTML = `
    <div class="gem-header">
      <span class="gem-title">上古玉魄 ${index + 1}</span>
      <button class="btn-remove" onclick="removeGemInput(${index})">×</button>
    </div>
    <div class="gem-fields">
      <div class="field-group">
        <label for="price-${index}">价格：</label>
        <input type="number" id="price-${index}" class="price-input" placeholder="例如：65" min="0" step="0.01">
      </div>
      <div class="field-group">
        <label for="attributes-${index}">属性信息：</label>
        <textarea id="attributes-${index}" class="attributes-textarea" rows="6" placeholder="请粘贴玉魄属性信息&#10;示例格式：&#10;內蒙区-雄鹰岭&#10;气血 +68&#10;¥65&#10;防御 +10 抗法暴 +19"></textarea>
      </div>
    </div>
    <div class="gem-errors" id="errors-${index}"></div>
  `;

  container.appendChild(gemItem);
};

window.removeGemInput = function(index) {
  const gemItem = document.querySelector(`.gem-input-item[data-index="${index}"]`);
  if (gemItem) {
    gemItem.remove();
  }
};

window.clearAll = function() {
  const container = document.getElementById('gemInputs');
  container.innerHTML = '';
  gemCount = 0;
  addGemInput();
  
  document.getElementById('resultsSection').style.display = 'none';
  document.getElementById('comparisonSection').style.display = 'none';
};

window.analyzeGems = function() {
  let raceType = document.getElementById('raceSelect').value;
  let gemType = document.getElementById('gemTypeSelect').value;
  
  const gemItems = document.querySelectorAll('.gem-input-item');
  const inputTexts = [];
  const gemData = [];
  let hasError = false;
  let detectedGemType = null;

  gemItems.forEach((item, index) => {
    const attributesTextarea = item.querySelector('.attributes-textarea');
    const errorsDiv = item.querySelector('.gem-errors');
    
    const attributesText = attributesTextarea.value.trim();

    errorsDiv.innerHTML = '';
    errorsDiv.classList.remove('show');

    if (!attributesText) {
      showError(errorsDiv, '请输入属性信息');
      hasError = true;
      return;
    }

    const parseResult = api.parse(attributesText);
    if (!parseResult) {
      const errors = api.parser.getErrors();
      showError(errorsDiv, errors.join('<br>'));
      hasError = true;
      return;
    }

    if (parseResult.gemType) {
      if (!detectedGemType) {
        detectedGemType = parseResult.gemType;
      } else if (detectedGemType !== parseResult.gemType) {
        showError(errorsDiv, '检测到不同类型的玉魄，请分别分析');
        hasError = true;
        return;
      }
    }

    if (parseResult.price === null) {
      showError(errorsDiv, '未找到价格信息');
      hasError = true;
      return;
    }

    inputTexts.push(attributesText);
    gemData.push({
      index,
      price: parseResult.price,
      attributesText
    });
  });

  if (hasError || gemData.length === 0) {
    return;
  }

  if (detectedGemType) {
    gemType = detectedGemType;
    document.getElementById('gemTypeSelect').value = gemType;
  }

  const options = {
    raceType: raceType === 'all' ? 'human' : raceType,
    gemType,
    calculateAllRaces: raceType === 'all'
  };

  const batchResult = api.batchAnalyze(inputTexts, options);

  if (!batchResult.success) {
    alert('分析失败，请检查输入格式');
    return;
  }

  displayResults(batchResult.results, options);
  displayComparison(batchResult.results);
};

function showError(errorsDiv, message) {
  errorsDiv.innerHTML = `<ul><li>${message}</li></ul>`;
  errorsDiv.classList.add('show');
}

function displayResults(results, options) {
  const resultsSection = document.getElementById('resultsSection');
  const resultsContent = document.getElementById('resultsContent');
  
  resultsContent.innerHTML = '';

  results.forEach(result => {
    const card = createResultCard(result, options);
    resultsContent.appendChild(card);
  });

  resultsSection.style.display = 'block';
}

function createResultCard(result, options) {
  const card = document.createElement('div');
  card.className = 'result-card';

  const gemData = result.parsedData;
  const calcResult = result.results[0];

  const headerHtml = `
    <div class="result-header">
      <span class="result-title">上古玉魄 ${result.index + 1}</span>
      <span class="result-price">¥${gemData.price}</span>
    </div>
  `;

  const detailsHtml = `
    <div class="result-details">
      <div class="detail-item">
        <div class="detail-label">灵尘等级</div>
        <div class="detail-value">${gemData.dustLevel}段</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">总属性点</div>
        <div class="detail-value highlight">${calcResult.totalAttributePoints.toFixed(2)}</div>
      </div>
      <div class="detail-item">
        <div class="detail-label">价格/属性点</div>
        <div class="detail-value highlight">¥${calcResult.pricePerPoint.toFixed(2)}</div>
      </div>
      ${calcResult.raceName ? `
      <div class="detail-item">
        <div class="detail-label">种族</div>
        <div class="detail-value">${calcResult.raceName}</div>
      </div>
      ` : ''}
    </div>
  `;

  let attributesHtml = '';
  if (gemData.baseAttribute) {
    attributesHtml += `
      <div class="attribute-item">
        <span class="attribute-name">${gemData.baseAttribute.name} (基础)</span>
        <span class="attribute-value">${gemData.baseAttribute.value}</span>
      </div>
    `;
  }

  gemData.additionalAttributes.forEach(attr => {
    attributesHtml += `
      <div class="attribute-item">
        <span class="attribute-name">${attr.name}</span>
        <span class="attribute-value">${attr.value}</span>
      </div>
    `;
  });

  const attributeListHtml = attributesHtml ? `
    <div class="attribute-list">
      <h4>属性列表</h4>
      ${attributesHtml}
    </div>
  ` : '';

  let effectsHtml = '';
  if (gemData.effects && gemData.effects.length > 0) {
    const effects = api.getSoulGemEffects();
    effectsHtml += '<div class="effects-list"><h4>特效</h4>';
    gemData.effects.forEach(effectKey => {
      const effect = effects[effectKey];
      if (effect) {
        effectsHtml += `
          <div class="effect-item">
            <span class="effect-name">${effect.name}</span>
            <span class="effect-description">${effect.description}</span>
          </div>
        `;
      }
    });
    effectsHtml += '</div>';
  }

  card.innerHTML = headerHtml + detailsHtml + attributeListHtml + effectsHtml;

  return card;
}

function displayComparison(results) {
  const comparisonSection = document.getElementById('comparisonSection');
  const comparisonContent = document.getElementById('comparisonContent');
  
  const allGems = [];
  results.forEach(result => {
    result.results.forEach(calcResult => {
      allGems.push({
        gemIndex: result.index,
        ...calcResult
      });
    });
  });

  const compared = api.compareGems(allGems);
  const bestGem = api.getBestValueGem(allGems);

  let bestValueHtml = '';
  if (bestGem) {
    bestValueHtml = `
      <div class="best-value">
        <h3>最佳性价比</h3>
        <div class="value">¥${bestGem.pricePerPoint.toFixed(2)}/属性点</div>
        <div>上古玉魄 ${bestGem.gemIndex + 1} - ${bestGem.raceName}</div>
      </div>
    `;
  }

  let tableHtml = `
    <table class="comparison-table">
      <thead>
        <tr>
          <th>排名</th>
          <th>玉魄</th>
          <th>种族</th>
          <th>价格</th>
          <th>总属性点</th>
          <th>价格/属性点</th>
        </tr>
      </thead>
      <tbody>
  `;

  compared.forEach(gem => {
    const rankClass = gem.rank <= 3 ? `rank-${gem.rank}` : '';
    tableHtml += `
      <tr class="${rankClass}">
        <td>${gem.rank}</td>
        <td>上古玉魄 ${gem.gemIndex + 1}</td>
        <td>${gem.raceName}</td>
        <td>¥${gem.price}</td>
        <td>${gem.totalAttributePoints.toFixed(2)}</td>
        <td>¥${gem.pricePerPoint.toFixed(2)}</td>
      </tr>
    `;
  });

  tableHtml += '</tbody></table>';

  comparisonContent.innerHTML = bestValueHtml + tableHtml;
  comparisonSection.style.display = 'block';
}

document.addEventListener('DOMContentLoaded', function() {
  console.log('上古玉魄属性分析器已加载');
});
