/* ============================================
   可复用组件库
   ============================================ */

const { useState, useEffect, useRef, useCallback } = React;

/* ---------- 图标 ---------- */
const Icon = ({ name, size = 20, strokeWidth = 1.5 }) => {
  const paths = {
    arrowRight: <path d="M5 12h14M13 5l7 7-7 7" />,
    check: <path d="M20 6L9 17l-5-5" />,
    menu: (
      <>
        <line x1="4" y1="7" x2="20" y2="7" />
        <line x1="4" y1="12" x2="20" y2="12" />
        <line x1="4" y1="17" x2="20" y2="17" />
      </>
    ),
    close: (
      <>
        <line x1="18" y1="6" x2="6" y2="18" />
        <line x1="6" y1="6" x2="18" y2="18" />
      </>
    ),
    sparkles: (
      <>
        <path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8" />
      </>
    ),
    bolt: <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
    layers: (
      <>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </>
    ),
    heart: <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />,
    arrowDown: <path d="M12 5v14M5 12l7 7 7-7" />,
    play: <polygon points="5 3 19 12 5 21 5 3" />,
    mail: (
      <>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
};

/* ---------- 导航栏 ---------- */
const Nav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#philosophy', label: '理念' },
    { href: '#topics', label: '方向' },
    { href: '#writing', label: '写作' },
    { href: '#subscribe', label: '订阅' },
  ];

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className={`nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-inner">
        <a href="#top" className="nav-logo" onClick={closeMenu}>
          <span className="nav-logo-dot"></span>
          知识像素
        </a>
        <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
          <li>
            <a href="#subscribe" className="nav-cta">
              关注公众号
            </a>
          </li>
        </ul>
        <button
          className="nav-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="菜单"
          aria-expanded={menuOpen}
        >
          <Icon name={menuOpen ? 'close' : 'menu'} size={20} />
        </button>
      </div>

      {/* 移动端菜单 */}
      {menuOpen && (
        <div className="nav-mobile-panel">
          <div className="glass-card" style={{ padding: '12px' }}>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '2px' }}>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    style={{
                      display: 'block',
                      padding: '12px 16px',
                      color: 'var(--text-secondary)',
                      textDecoration: 'none',
                      borderRadius: '12px',
                      fontSize: '15px',
                      fontWeight: 500,
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#subscribe"
                  onClick={closeMenu}
                  style={{
                    display: 'block',
                    padding: '12px 16px',
                    color: '#fff',
                    background: 'var(--text-primary)',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: 500,
                    textAlign: 'center',
                    textDecoration: 'none',
                    marginTop: '4px',
                  }}
                >
                  关注公众号
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </nav>
  );
};

/* ---------- 玻璃卡片 ---------- */
const GlassCard = ({ children, className = '', style = {} }) => (
  <div className={`glass-card ${className}`} style={style}>
    {children}
  </div>
);

/* ---------- 按钮 ---------- */
const Button = ({ variant = 'primary', children, href, onClick, className = '' }) => {
  const baseClass = `btn btn-${variant} ${className}`;
  if (href) {
    return (
      <a href={href} className={baseClass} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <button className={baseClass} onClick={onClick}>
      {children}
    </button>
  );
};

/* ---------- 滚动揭示 Hook ---------- */
const useReveal = (delay = 0) => {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // 如果用户偏好减少动画，直接显示
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mql.matches) {
      el.classList.add('visible');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            if (delay) {
              entry.target.style.transitionDelay = `${delay}ms`;
            }
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay]);

  return ref;
};

/* ---------- 特性卡片 ---------- */
const FeatureCard = ({ icon, title, desc, delay = 0 }) => {
  const ref = useReveal(delay);
  return (
    <div ref={ref} className="reveal glass-card feature-card">
      <div className="feature-icon">
        <Icon name={icon} size={22} strokeWidth={1.8} />
      </div>
      <h3>{title}</h3>
      <p>{desc}</p>
    </div>
  );
};

/* ---------- 章节标题 ---------- */
const SectionHeader = ({ eyebrow, title, desc }) => {
  const ref = useReveal();
  return (
    <div ref={ref} className="reveal section-header">
      {eyebrow && <div className="section-eyebrow">{eyebrow}</div>}
      <h2 className="section-title">{title}</h2>
      {desc && <p className="section-desc">{desc}</p>}
    </div>
  );
};

/* ---------- 模态弹窗 ---------- */
const Modal = ({ open, onClose, title, subtitle, children }) => {
  const overlayRef = useRef(null);

  // Esc 关闭
  useEffect(() => {
    if (!open) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    // 禁止背景滚动
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  const handleOverlayClick = useCallback((e) => {
    if (e.target === overlayRef.current) onClose();
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      className={`modal-overlay ${open ? 'active' : ''}`}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
    >
      <div className="modal">
        <div className="modal-header">
          <div>
            <div className="modal-title">{title}</div>
            {subtitle && <div className="modal-subtitle">{subtitle}</div>}
          </div>
          <button className="modal-close" onClick={onClose} aria-label="关闭">
            <Icon name="close" size={18} />
          </button>
        </div>
        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
};

/* ---------- 支持者头像 ---------- */
const SupporterAvatar = ({ name, avatarUrl }) => {
  if (avatarUrl) {
    return (
      <div className="supporter-avatar">
        <img src={avatarUrl} alt={name} />
      </div>
    );
  }
  // 文字占位头像
  return (
    <div className="supporter-avatar">
      {name.charAt(0)}
    </div>
  );
};

/* ---------- 页脚 ---------- */
const Footer = ({ onAboutClick }) => {
  return (
    <footer className="footer footer-simple">
      <div className="container">
        <div className="footer-simple-inner">
          <a href="#top" className="nav-logo">
            <span className="nav-logo-dot"></span>
            知识像素
          </a>
          <p className="footer-simple-desc">
            叶祈祤的个人知识库 · 持续沉淀，慢慢分享
          </p>
          <div className="footer-bottom footer-bottom-center">
            <span>&copy; 2026 知识像素 · 叶祈祤. 保留所有权利。</span>
            <button className="footer-link-btn" onClick={onAboutClick}>
              关于我们
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

/* 暴露到全局 */
Object.assign(window, {
  Nav,
  Footer,
  GlassCard,
  Button,
  FeatureCard,
  SectionHeader,
  Icon,
  useReveal,
  Modal,
  SupporterAvatar,
});
