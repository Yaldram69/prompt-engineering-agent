const form = document.getElementById('prompt-form');
const requestInput = document.getElementById('user-request');
const modeSelect = document.getElementById('mode');
const frameworkSelect = document.getElementById('framework');
const frameworkList = document.getElementById('framework-list');
const selectedFrameworkEl = document.getElementById('selected-framework');
const selectionReasonEl = document.getElementById('selection-reason');
const optimizedPromptEl = document.getElementById('optimized-prompt');
const copyButton = document.getElementById('copy-button');

function setManualMode(enabled) {
  frameworkSelect.disabled = !enabled;
}

async function loadFrameworks() {
  try {
    const response = await fetch('/api/frameworks');
    const data = await response.json();
    frameworkSelect.innerHTML = '<option value="">Select a framework</option>';
    frameworkList.innerHTML = '';
    const frameworks = data.frameworks || [];
    frameworks.forEach((framework) => {
      const option = document.createElement('option');
      option.value = framework.name;
      option.textContent = framework.name;
      frameworkSelect.appendChild(option);

      const chip = document.createElement('span');
      chip.textContent = framework.name;
      frameworkList.appendChild(chip);
    });
  } catch (error) {
    console.error(error);
  }
}

modeSelect.addEventListener('change', () => setManualMode(modeSelect.value === 'manual'));
setManualMode(false);
loadFrameworks();

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const prompt = requestInput.value.trim();
  if (!prompt) {
    selectedFrameworkEl.textContent = 'Please enter a request first.';
    selectionReasonEl.textContent = 'The agent needs a user request to analyze.';
    optimizedPromptEl.textContent = 'Your optimized prompt will appear here.';
    return;
  }

  const payload = {
    prompt,
    mode: modeSelect.value,
    selected_framework: modeSelect.value === 'manual' ? frameworkSelect.value : null,
  };

  try {
    const response = await fetch('/api/optimize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const result = await response.json();
    selectedFrameworkEl.textContent = result.framework_used || 'Unknown';
    selectionReasonEl.textContent = result.reasoning || 'No reasoning available.';
    optimizedPromptEl.textContent = result.optimized_prompt || 'No prompt generated.';
  } catch (error) {
    selectedFrameworkEl.textContent = 'Request failed';
    selectionReasonEl.textContent = 'The API request did not complete successfully.';
    optimizedPromptEl.textContent = String(error);
  }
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
