// Copy Git Commands to Clipboard
const btnCopyGit = document.getElementById('btn-copy-git');
const gitCommandsEl = document.getElementById('git-commands');

if (btnCopyGit && gitCommandsEl) {
  btnCopyGit.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(gitCommandsEl.textContent);
      const originalText = btnCopyGit.textContent;
      btnCopyGit.textContent = '✓ Copied!';
      btnCopyGit.style.borderColor = '#3fb950';
      btnCopyGit.style.color = '#3fb950';

      setTimeout(() => {
        btnCopyGit.textContent = originalText;
        btnCopyGit.style.borderColor = '';
        btnCopyGit.style.color = '';
      }, 2500);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  });
}

// Checklist Item Interactive Toggle
const checkboxes = document.querySelectorAll('.checklist-item input[type="checkbox"]');

checkboxes.forEach(chk => {
  chk.addEventListener('change', (e) => {
    const label = e.target.nextElementSibling;
    if (e.target.checked) {
      label.style.opacity = '1';
    } else {
      label.style.opacity = '0.6';
    }
  });
});
