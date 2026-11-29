const resourceName = document.getElementById('resource-name');
const sourceDialog = document.getElementById('source-dialog');
const sourceCode = document.getElementById('source-code');
const displayName = resourceName.textContent;
let previousClick = -Infinity;
let restoreName;

resourceName.addEventListener('click', () => {
  const now = performance.now();
  if (now - previousClick <= 400) {
    previousClick = -Infinity;
    sourceDialog.returnValue = '';
    sourceCode.value = '';
    sourceDialog.showModal();
    return;
  }
  previousClick = now;
});

sourceDialog.addEventListener('close', () => {
  const reveal = sourceDialog.returnValue === 'reveal' && sourceCode.value === '15';
  sourceCode.value = '';
  if (!reveal) return;

  clearTimeout(restoreName);
  resourceName.textContent = 'PrepArc';
  restoreName = setTimeout(() => {
    resourceName.textContent = displayName;
  }, 3000);
});
