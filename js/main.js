// ========================================
// AI Agent 学习记录网页 - 主交互脚本
// ========================================

// 工具函数
const Utils = {
  // 格式化日期
  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  },

  // 格式化相对时间
  formatRelativeTime(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return '今天';
    if (days === 1) return '昨天';
    if (days < 7) return `${days}天前`;
    if (days < 30) return `${Math.floor(days / 7)}周前`;
    if (days < 365) return `${Math.floor(days / 30)}个月前`;
    return `${Math.floor(days / 365)}年前`;
  },

  // 防抖函数
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // 加载JSON数据
  async loadJSON(url) {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('加载JSON数据失败:', error);
      return null;
    }
  },

  // 创建元素
  createElement(tag, className, content) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (content) element.innerHTML = content;
    return element;
  }
};

// 导航栏控制
class Navigation {
  constructor() {
    this.navbar = document.querySelector('.navbar');
    this.toggle = document.querySelector('.navbar-toggle');
    this.nav = document.querySelector('.navbar-nav');
    this.init();
  }

  init() {
    // 移动端菜单切换
    if (this.toggle) {
      this.toggle.addEventListener('click', () => this.toggleMenu());
    }

    // 点击导航链接后关闭菜单
    if (this.nav) {
      this.nav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => this.closeMenu());
      });
    }

    // 点击外部关闭菜单
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.navbar') && this.nav?.classList.contains('active')) {
        this.closeMenu();
      }
    });

    // 设置当前页面为活跃状态
    this.setActiveLink();
  }

  toggleMenu() {
    this.nav?.classList.toggle('active');
  }

  closeMenu() {
    this.nav?.classList.remove('active');
  }

  setActiveLink() {
    const currentPath = window.location.pathname;
    document.querySelectorAll('.navbar-nav a').forEach(link => {
      if (link.getAttribute('href') === currentPath ||
          (currentPath.includes(link.getAttribute('href')) && link.getAttribute('href') !== '/')) {
        link.classList.add('active');
      }
    });
  }
}

// 搜索功能
class Search {
  constructor(inputSelector, onSearch) {
    this.input = document.querySelector(inputSelector);
    this.onSearch = onSearch;
    this.init();
  }

  init() {
    if (!this.input) return;

    this.input.addEventListener('input', Utils.debounce((e) => {
      const query = e.target.value.trim().toLowerCase();
      this.onSearch(query);
    }, 300));
  }
}

// 筛选功能
class Filters {
  constructor(containerSelector, onFilter) {
    this.container = document.querySelector(containerSelector);
    this.onFilter = onFilter;
    this.activeFilter = 'all';
    this.init();
  }

  init() {
    if (!this.container) return;

    this.container.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const filter = e.target.dataset.filter;
        this.setFilter(filter);
      });
    });
  }

  setFilter(filter) {
    this.activeFilter = filter;

    // 更新按钮状态
    this.container.querySelectorAll('.filter-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === filter);
    });

    // 触发回调
    this.onFilter(filter);
  }
}

// 学习笔记加载
class NotesLoader {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.init();
  }

  async init() {
    if (!this.container) return;

    const data = await Utils.loadJSON('./data/notes.json');
    if (data && data.notes) {
      this.render(data.notes);
    }
  }

  render(notes) {
    this.container.innerHTML = notes.map(note => `
      <div class="timeline-item fade-in">
        <div class="timeline-date">${Utils.formatDate(note.date)}</div>
        <div class="timeline-title">${note.title}</div>
        <div class="timeline-content markdown-content">
          ${note.content}
        </div>
        <div class="timeline-tags">
          ${note.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }
}

// 项目展示加载
class ProjectsLoader {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.init();
  }

  async init() {
    if (!this.container) return;

    const data = await Utils.loadJSON('./data/projects.json');
    if (data && data.projects) {
      this.render(data.projects);
    }
  }

  render(projects) {
    this.container.innerHTML = projects.map(project => `
      <div class="project-card fade-in" data-project-id="${project.id}">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="tags" style="margin-bottom: var(--spacing-md);">
          ${project.tech.map(t => `<span class="tag">${t}</span>`).join('')}
        </div>
        <div class="project-meta">
          <span class="status-tag tag ${this.getStatusClass(project.status)}">${project.status}</span>
          <div>
            ${project.github ? `<a href="${project.github}" target="_blank" class="btn btn-outline" style="padding: 4px 12px; font-size: 0.75rem;">GitHub</a>` : ''}
            ${project.demo ? `<a href="${project.demo}" target="_blank" class="btn btn-primary" style="padding: 4px 12px; font-size: 0.75rem; margin-left: 8px;">演示</a>` : ''}
          </div>
        </div>
      </div>
    `).join('');
  }

  getStatusClass(status) {
    const statusMap = {
      '进行中': 'warning',
      '已完成': 'success',
      '计划中': 'tag'
    };
    return statusMap[status] || 'tag';
  }
}

// 资源收藏加载
class ResourcesLoader {
  constructor(containerSelector) {
    this.container = document.querySelector(containerSelector);
    this.init();
  }

  async init() {
    if (!this.container) return;

    const data = await Utils.loadJSON('./data/resources.json');
    if (data && data.resources) {
      this.render(data.resources);
    }
  }

  render(resources) {
    this.container.innerHTML = resources.map(resource => `
      <div class="resource-card fade-in">
        <h4>${resource.title}</h4>
        <p>${resource.description}</p>
        <div class="tags" style="margin-bottom: var(--spacing-sm);">
          <span class="tag">${resource.category}</span>
        </div>
        <div class="resource-meta">
          <span>${Utils.formatRelativeTime(resource.addedDate)}</span>
          <a href="${resource.url}" target="_blank" class="btn btn-outline" style="padding: 4px 12px; font-size: 0.75rem;">访问</a>
        </div>
      </div>
    `).join('');
  }
}

// 进度追踪
class ProgressTracker {
  constructor() {
    this.init();
  }

  init() {
    // 渲染进度条
    document.querySelectorAll('.skill-item').forEach(item => {
      const progress = item.dataset.progress;
      const fill = item.querySelector('.progress-bar-fill');
      if (fill && progress) {
        fill.style.width = `${progress}%`;
      }
    });

    // 渲染统计数字动画
    this.animateNumbers();
  }

  animateNumbers() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const numberEl = entry.target;
          const target = parseInt(numberEl.dataset.target);
          this.countUp(numberEl, target);
          observer.unobserve(numberEl);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll('.stat-number[data-target]').forEach(el => {
      observer.observe(el);
    });
  }

  countUp(element, target) {
    const duration = 1500;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        element.textContent = target;
        clearInterval(timer);
      } else {
        element.textContent = Math.floor(current);
      }
    }, 16);
  }
}

// 模态框控制
class Modal {
  constructor() {
    this.overlay = document.querySelector('.modal-overlay');
    this.modal = document.querySelector('.modal');
    this.closeBtn = document.querySelector('.modal-close');
    this.init();
  }

  init() {
    if (this.closeBtn) {
      this.closeBtn.addEventListener('click', () => this.close());
    }

    if (this.overlay) {
      this.overlay.addEventListener('click', (e) => {
        if (e.target === this.overlay) this.close();
      });
    }

    // ESC键关闭
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.overlay?.classList.contains('active')) {
        this.close();
      }
    });
  }

  open(content) {
    if (this.modal) {
      const contentArea = this.modal.querySelector('.modal-content') || this.modal;
      contentArea.innerHTML = content;
    }
    this.overlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.overlay?.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// 页面初始化
document.addEventListener('DOMContentLoaded', () => {
  // 初始化导航
  new Navigation();

  // 初始化搜索
  const searchInput = document.querySelector('.search-box input');
  if (searchInput) {
    new Search('.search-box input', (query) => {
      console.log('搜索:', query);
      // 各页面自行实现搜索逻辑
    });
  }

  // 根据当前页面加载对应内容
  const currentPath = window.location.pathname;

  if (currentPath.includes('/notes')) {
    new NotesLoader('.timeline');
  } else if (currentPath.includes('/projects')) {
    new ProjectsLoader('.grid');
  } else if (currentPath.includes('/resources')) {
    new ResourcesLoader('.grid');
  } else if (currentPath.includes('/progress')) {
    new ProgressTracker();
  }

  // 初始化模态框
  new Modal();

  // 添加淡入动画
  document.querySelectorAll('.card, .module-card, .project-card, .resource-card').forEach((el, index) => {
    el.style.animationDelay = `${index * 100}ms`;
  });
});