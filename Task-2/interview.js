/**
 * TaskPulse Enterprise - Interactive Q&A Study Modal Engine
 */
document.addEventListener('DOMContentLoaded', () => {
  const qaModalBtn = document.getElementById('qaModalBtn');
  const quickGuideBtn = document.getElementById('quickGuideBtn');
  const qaModal = document.getElementById('qaModal');
  const closeQaModalBtn = document.getElementById('closeQaModalBtn');
  const container = document.getElementById('qaAccordionContainer');
  const tabs = document.querySelectorAll('.qa-tab');

  if (!container || typeof INTERVIEW_QUESTIONS === 'undefined') return;

  let activeTab = 'all';

  // Render Q&A Accordion Items
  function renderQaCards() {
    container.innerHTML = '';

    const filtered = INTERVIEW_QUESTIONS.filter(item => {
      if (activeTab === 'dom' && item.id > 4 && item.id !== 6 && item.id !== 7) return false;
      if (activeTab === 'es6' && (item.id <= 4 || item.id === 6 || item.id === 7)) return false;
      return true;
    });

    filtered.forEach(item => {
      const card = document.createElement('div');
      card.className = 'qa-card';
      card.dataset.id = item.id;

      card.innerHTML = `
        <div class="qa-header">
          <span class="qa-question">${item.question}</span>
          <i class="fa-solid fa-chevron-down qa-toggle-icon"></i>
        </div>
        <div class="qa-content">
          ${item.answer}
        </div>
      `;

      container.appendChild(card);
    });
  }

  // Event Delegation for Accordion Toggling
  container.addEventListener('click', (e) => {
    const header = e.target.closest('.qa-header');
    if (!header) return;

    const card = header.closest('.qa-card');
    const isOpen = card.classList.contains('open');

    // Close other open cards
    document.querySelectorAll('.qa-card.open').forEach(openCard => {
      if (openCard !== card) openCard.classList.remove('open');
    });

    card.classList.toggle('open', !isOpen);
  });

  // Category Tab Switching
  tabs.forEach(tab => {
    tab.addEventListener('click', (e) => {
      tabs.forEach(t => t.classList.remove('active'));
      e.target.classList.add('active');
      activeTab = e.target.dataset.tab;
      renderQaCards();
    });
  });

  // Modal Open & Close Control
  function openModal() {
    qaModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    qaModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  qaModalBtn?.addEventListener('click', openModal);
  quickGuideBtn?.addEventListener('click', openModal);
  closeQaModalBtn?.addEventListener('click', closeModal);

  qaModal?.addEventListener('click', (e) => {
    if (e.target === qaModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !qaModal.classList.contains('hidden')) {
      closeModal();
    }
  });

  renderQaCards();
});
