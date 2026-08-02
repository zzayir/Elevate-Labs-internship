/**
 * TaskPulse Enterprise - Core Application Engine
 * Vanilla JavaScript DOM Manipulation, Event Delegation & State Engine
 */

(function () {
  'use strict';

  // ==========================================
  // 1. STATE MANAGEMENT
  // ==========================================
  const STORAGE_KEY = 'taskpulse_enterprise_tasks_v2';

  let tasks = [];
  let currentView = 'all'; // 'all', 'active', 'completed', 'high', 'cat-Work', etc.
  let searchQuery = '';
  let sortBy = 'newest';

  const DEFAULT_TASKS = [
    {
      id: 'task-101',
      title: 'Master DOM Selection & Event Delegation in Vanilla JS',
      completed: true,
      priority: 'high',
      category: 'Study',
      createdAt: Date.now() - 3600000 * 6
    },
    {
      id: 'task-102',
      title: 'Build ultra-professional responsive SaaS dashboard UI',
      completed: false,
      priority: 'high',
      category: 'Work',
      createdAt: Date.now() - 3600000 * 3
    },
    {
      id: 'task-103',
      title: 'Review ES6 Scope, Arrow Functions & Closure concepts',
      completed: false,
      priority: 'medium',
      category: 'Study',
      createdAt: Date.now() - 3600000 * 1
    }
  ];

  // ==========================================
  // 2. DOM SELECTORS
  // ==========================================
  const taskForm = document.getElementById('taskForm');
  const taskInput = document.getElementById('taskInput');
  const taskCategory = document.getElementById('taskCategory');
  const taskList = document.getElementById('taskList');
  const emptyState = document.getElementById('emptyState');
  const currentViewTitle = document.getElementById('currentViewTitle');

  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const sortSelect = document.getElementById('sortSelect');

  const metricTotal = document.getElementById('metricTotal');
  const metricPending = document.getElementById('metricPending');
  const metricDone = document.getElementById('metricDone');
  const metricPercent = document.getElementById('metricPercent');
  const metricProgressBar = document.getElementById('metricProgressBar');

  const countAll = document.getElementById('countAll');
  const countActive = document.getElementById('countActive');
  const countCompleted = document.getElementById('countCompleted');
  const countHigh = document.getElementById('countHigh');

  const markAllBtn = document.getElementById('markAllBtn');
  const clearCompletedBtn = document.getElementById('clearCompletedBtn');
  const toastContainer = document.getElementById('toastContainer');

  // ==========================================
  // 3. STORAGE & NOTIFICATIONS
  // ==========================================
  function loadTasks() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      tasks = data ? JSON.parse(data) : [...DEFAULT_TASKS];
      if (!data) saveTasks();
    } catch (e) {
      tasks = [...DEFAULT_TASKS];
    }
  }

  function saveTasks() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (e) {
      console.error('Failed to save to localStorage', e);
    }
  }

  function showToast(message, icon = 'fa-check-circle') {
    if (!toastContainer) return;

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <i class="fa-solid ${icon} toast-icon"></i>
      <span>${escapeHTML(message)}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 250);
    }, 2500);
  }

  // ==========================================
  // 4. RENDERING ENGINE
  // ==========================================
  function render() {
    // 1. Filter Tasks
    let filtered = tasks.filter(task => {
      if (currentView === 'active' && task.completed) return false;
      if (currentView === 'completed' && !task.completed) return false;
      if (currentView === 'high' && task.priority !== 'high') return false;
      if (currentView.startsWith('cat-')) {
        const targetCat = currentView.replace('cat-', '');
        if (task.category !== targetCat) return false;
      }

      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        return task.title.toLowerCase().includes(q) || task.category.toLowerCase().includes(q);
      }

      return true;
    });

    // 2. Sort Tasks
    filtered.sort((a, b) => {
      if (sortBy === 'newest') return b.createdAt - a.createdAt;
      if (sortBy === 'oldest') return a.createdAt - b.createdAt;
      if (sortBy === 'priority') {
        const pOrder = { high: 3, medium: 2, low: 1 };
        return pOrder[b.priority] - pOrder[a.priority];
      }
      return 0;
    });

    // 3. Render List Elements
    taskList.innerHTML = '';

    if (filtered.length === 0) {
      emptyState.classList.remove('hidden');
    } else {
      emptyState.classList.add('hidden');

      filtered.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-row ${task.completed ? 'completed' : ''}`;
        li.dataset.id = task.id;

        li.innerHTML = `
          <div class="row-left">
            <div class="checkbox-custom" role="checkbox" aria-checked="${task.completed}">
              <i class="fa-solid fa-check"></i>
            </div>
            <div class="title-wrapper">
              <span class="task-text" title="Double click to edit">${escapeHTML(task.title)}</span>
              <div class="row-tags">
                <span class="tag-p ${task.priority}">${task.priority}</span>
                <span class="tag-cat">• ${escapeHTML(task.category)}</span>
              </div>
            </div>
          </div>
          <div class="row-right">
            <button class="action-btn edit-btn" title="Edit title"><i class="fa-solid fa-pen"></i></button>
            <button class="action-btn del-btn" title="Delete task"><i class="fa-solid fa-trash-can"></i></button>
          </div>
        `;

        taskList.appendChild(li);
      });
    }

    // 4. Update Navigation Badges & Metrics
    updateMetrics();
  }

  function updateMetrics() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const highCount = tasks.filter(t => t.priority === 'high' && !t.completed).length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    // Header Metrics
    if (metricTotal) metricTotal.textContent = total;
    if (metricPending) metricPending.textContent = pending;
    if (metricDone) metricDone.textContent = completed;
    if (metricPercent) metricPercent.textContent = `${percent}%`;
    if (metricProgressBar) metricProgressBar.style.width = `${percent}%`;

    // Sidebar Counts
    if (countAll) countAll.textContent = total;
    if (countActive) countActive.textContent = pending;
    if (countCompleted) countCompleted.textContent = completed;
    if (countHigh) countHigh.textContent = highCount;
  }

  function escapeHTML(str) {
    return str.replace(/[&<>'"]/g, 
      tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
    );
  }

  // ==========================================
  // 5. EVENT ACTIONS & DOM MANIPULATION
  // ==========================================
  function handleAddTask(e) {
    e.preventDefault();

    const title = taskInput.value.trim();
    if (!title) return;

    const selectedPriority = document.querySelector('input[name="priority"]:checked')?.value || 'medium';

    const newTask = {
      id: 'task-' + Date.now(),
      title: title,
      completed: false,
      priority: selectedPriority,
      category: taskCategory.value,
      createdAt: Date.now()
    };

    tasks.unshift(newTask);
    saveTasks();
    render();

    taskInput.value = '';
    showToast('New task added!');
  }

  function toggleTask(id) {
    tasks = tasks.map(t => {
      if (t.id === id) {
        const nextState = !t.completed;
        showToast(nextState ? 'Task completed! 🎉' : 'Task restored to pending', nextState ? 'fa-circle-check' : 'fa-rotate-left');
        return { ...t, completed: nextState };
      }
      return t;
    });
    saveTasks();
    render();
  }

  function deleteTask(id) {
    const el = taskList.querySelector(`[data-id="${id}"]`);
    if (el) {
      el.classList.add('removing');
      setTimeout(() => {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        render();
        showToast('Task removed', 'fa-trash-can');
      }, 250);
    } else {
      tasks = tasks.filter(t => t.id !== id);
      saveTasks();
      render();
    }
  }

  // Inline Title Editing
  function startEditingTitle(taskId) {
    const row = taskList.querySelector(`[data-id="${taskId}"]`);
    if (!row) return;

    const textSpan = row.querySelector('.task-text');
    const currentTitle = tasks.find(t => t.id === taskId)?.title || '';

    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'edit-title-input';
    input.value = currentTitle;

    textSpan.replaceWith(input);
    input.focus();

    function finishEdit() {
      const newTitle = input.value.trim();
      if (newTitle && newTitle !== currentTitle) {
        tasks = tasks.map(t => t.id === taskId ? { ...t, title: newTitle } : t);
        saveTasks();
        showToast('Task title updated!');
      }
      render();
    }

    input.addEventListener('blur', finishEdit);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') finishEdit();
      if (e.key === 'Escape') render();
    });
  }

  // Priority Selector Radio Click State
  function handlePriorityChange() {
    document.querySelectorAll('.p-option').forEach(label => {
      const radio = label.querySelector('input');
      label.classList.toggle('active', radio.checked);
    });
  }

  // Navigation Filter Click
  function handleNavClick(e) {
    const btn = e.target.closest('.nav-item');
    if (!btn) return;

    document.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    if (btn.dataset.view) {
      currentView = btn.dataset.view;
    } else if (btn.dataset.category) {
      currentView = `cat-${btn.dataset.category}`;
    }

    // Update Title Banner
    if (currentViewTitle) {
      const label = btn.querySelector('span:not(.nav-count)')?.textContent || 'Tasks';
      currentViewTitle.textContent = label;
    }

    render();
  }

  // ==========================================
  // 6. EVENT DELEGATION SETUP
  // ==========================================
  function initEventListeners() {
    // Form submission
    taskForm.addEventListener('submit', handleAddTask);

    // Priority selector radios
    document.querySelectorAll('input[name="priority"]').forEach(radio => {
      radio.addEventListener('change', handlePriorityChange);
    });

    // EVENT DELEGATION on Task List Container
    taskList.addEventListener('click', (e) => {
      const row = e.target.closest('.task-row');
      if (!row) return;

      const taskId = row.dataset.id;

      if (e.target.closest('.del-btn')) {
        deleteTask(taskId);
        return;
      }

      if (e.target.closest('.edit-btn')) {
        startEditingTitle(taskId);
        return;
      }

      if (e.target.closest('.checkbox-custom') || e.target.closest('.task-text')) {
        toggleTask(taskId);
      }
    });

    // Double click on title to edit
    taskList.addEventListener('dblclick', (e) => {
      const row = e.target.closest('.task-row');
      if (row && e.target.classList.contains('task-text')) {
        startEditingTitle(row.dataset.id);
      }
    });

    // Navigation Sidebar click
    document.querySelector('.sidebar-nav')?.addEventListener('click', handleNavClick);

    // Search Input
    searchInput?.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      clearSearchBtn.classList.toggle('hidden', searchQuery.length === 0);
      render();
    });

    clearSearchBtn?.addEventListener('click', () => {
      searchInput.value = '';
      searchQuery = '';
      clearSearchBtn.classList.add('hidden');
      render();
    });

    // Sort Dropdown
    sortSelect?.addEventListener('change', (e) => {
      sortBy = e.target.value;
      render();
    });

    // Batch Actions
    markAllBtn?.addEventListener('click', () => {
      if (tasks.length === 0) return;
      const allDone = tasks.every(t => t.completed);
      tasks = tasks.map(t => ({ ...t, completed: !allDone }));
      saveTasks();
      render();
      showToast(allDone ? 'Tasks reset' : 'All tasks marked complete! 🎉');
    });

    clearCompletedBtn?.addEventListener('click', () => {
      const count = tasks.filter(t => t.completed).length;
      if (count === 0) return;
      tasks = tasks.filter(t => !t.completed);
      saveTasks();
      render();
      showToast(`Cleared ${count} completed task(s)`, 'fa-trash-can');
    });

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      // '/' key focuses search bar
      if (e.key === '/' && document.activeElement !== taskInput && document.activeElement !== searchInput) {
        e.preventDefault();
        searchInput?.focus();
      }
    });
  }

  // Initialize
  function init() {
    loadTasks();
    initEventListeners();
    render();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
