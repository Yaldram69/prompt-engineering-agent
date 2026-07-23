import { frameworkCatalog, generateRecommendation } from './prompt-engineer.js';

const form = document.getElementById('prompt-form');
const requestInput = document.getElementById('user-request');
const modeSelect = document.getElementById('mode');
const frameworkSelect = document.getElementById('framework');
const frameworkList = document.getElementById('framework-list');
const selectedFrameworkEl = document.getElementById('selected-framework');
const selectionReasonEl = document.getElementById('selection-reason');
const optimizedPromptEl = document.getElementById('optimized-prompt');
const copyButton = document.getElementById('copy-button');

function populateFrameworkOptions() {
  frameworkSelect.innerHTML = '<option value="">Select a framework</option>';
  frameworkList.innerHTML = '';

  for (const framework of frameworkCatalog) {
    const option = document.createElement('option');
    option.value = framework.name;
    option.textContent = framework.name;
    frameworkSelect.appendChild(option);

    const chip = document.createElement('span');
    chip.textContent = framework.name;
    frameworkList.appendChild(chip);
  }
}

function setManualMode(enabled) {
  frameworkSelect.disabled = !enabled;
}

modeSelect.addEventListener('change', () => {
  setManualMode(modeSelect.value === 'manual');
});

populateFrameworkOptions();
setManualMode(false);

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const request = requestInput.value.trim();
  if (!request) {
    selectedFrameworkEl.textContent = 'Please enter a request first.';
    selectionReasonEl.textContent = 'The agent needs a user request to analyze.';
    optimizedPromptEl.textContent = 'Your optimized prompt will appear here.';
    return;
  }

  const overrideFramework = modeSelect.value === 'manual' ? frameworkSelect.value : undefined;
  const result = generateRecommendation(request, overrideFramework);

  selectedFrameworkEl.textContent = result.framework;
  selectionReasonEl.textContent = result.explanation;
  optimizedPromptEl.textContent = result.optimizedPrompt;
});

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(optimizedPromptEl.textContent);
    copyButton.textContent = 'Copied';
    setTimeout(() => {
      copyButton.textContent = 'Copy';
    }, 1400);
  } catch (error) {
    copyButton.textContent = 'Copy failed';
  }
});
