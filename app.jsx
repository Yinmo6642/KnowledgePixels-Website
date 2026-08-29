/* ============================================
   知识像素 Knowledge in Pixels — 主应用
   ============================================ */

const { useState, useEffect, useRef } = React;

const QR_CODE_URL = 'https://aka.doubaocdn.com/s/0ctuCfjlh3';

// 8 位支持者 — 头像与名字严格一一对应
const SUPPORTERS = [
  { name: '雨霖林',   avatar: 'https://aka.doubaocdn.com/s/gCa5bvFTv2' },
  { name: '沐洛兮',   avatar: 'https://aka.doubaocdn.com/s/wOC9FULxBL' },
  { name: '长烟一空', avatar: 'https://aka.doubaocdn.com/s/bfzc6xE3qW' },
  { name: '桜缘',     avatar: 'https://aka.doubaocdn.com/s/5yNdreyjo8' },
  { name: '粥',       avatar: 'https://aka.doubaocdn.com/s/yDa6IbC5Y8' },
  { name: '点头说yes', avatar: 'https://aka.doubaocdn.com/s/oXRGQt96Rr' },
  { name: 'c',        avatar: 'https://aka.doubaocdn.com/s/JVUUqaHrj3' },
  { name: '叶祈祤',   avatar: null }, // 首字占位头像
];

/* ---------- Hero 彩色流线 SVG ---------- */
const HeroWaves = () => {
  return (
    <svg
      className="hero-waves"
      viewBox="0 0 900 200"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <path
        className="hero-wave wave-pink"
        d="M 0 100 Q 150 40 300 90 T 600 110 T 900 80"
      />
      <path
        className="hero-wave wave-purple"
        d="M 0 120 Q 180 70 360 110 T 720 130 T 900 100"
      />
      <path
        className="hero-wave wave-blue"
        d="M 0 80 Q 200 30 400 70 T 800 90 T 900 60"
      />
      <path
        className="hero-wave wave-cyan"
        d="M 0 140 Q 220 100 440 130 T 880 150 T 900 120"
      />
    </svg>
  );
};

/* ---------- Hero ---------- */
const Hero = () => {
  const titleRef = useReveal();
  const subRef = useReveal(100);
  const actionsRef = useReveal(200);

  return (
    <section id="top" className="hero">
      <div className="hero-inner">
        <div ref={titleRef} className="reveal">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot"></span>
            叶祈祤的个人知识库
          </div>

          <HeroWaves />

          <h1 className="hero-display">
            <div className="hero-display-line">
              <span className="hero-display-word word-rainbow">KNOWLEDGE</span>
            </div>
            <div className="hero-display-line">
              <span className="hero-display-word word-outline">IN</span>
              <span className="hero-display-word word-solid">PIXELS</span>
            </div>
          </h1>

          <div className="hero-zh">
            <div className="hero-zh-title">知识像素</div>
          </div>
        </div>

        <p ref={subRef} className="hero-subtitle reveal">
          一个正在生长的个人知识库。把零散的思考沉淀下来，把值得被认真对待的内容，一篇一篇写出来。
        </p>

        <div ref={actionsRef} className="hero-actions reveal">
          <a href="#subscribe" className="btn btn-primary">
            关注公众号
            <Icon name="arrowRight" size={16} />
          </a>
          <a href="#philosophy" className="btn btn-glass">
            了解更多
          </a>
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>向下滚动</span>
        <div className="hero-scroll-hint-line"></div>
      </div>
    </section>
  );
};

/* ---------- 理念区 ---------- */
const Philosophy = () => {
  const items = [
    {
      label: '沉淀',
      desc: '把零散的思考收拢成型，让读过的书、做过的事、踩过的坑都留下清晰的痕迹。',
    },
    {
      label: '整理',
      desc: '信息只有被结构化才有价值。分类、串联、去重，让知识之间彼此照亮。',
    },
    {
      label: '分享',
      desc: '写出来是最好的理解方式。如果恰好对你也有用，那是额外的惊喜。',
    },
  ];

  return (
    <section id="philosophy" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="关于这里"
          title="三个关键词"
          desc="这是我对这个知识库的自我要求，也是它会慢慢长成的样子。"
        />
        <div className="philosophy-grid">
          {items.map((item, i) => (
            <PhilosophyCard key={i} item={item} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
};

const PhilosophyCard = ({ item, delay = 0 }) => {
  const ref = useReveal(delay);
  return (
    <div ref={ref} className="reveal glass-card philosophy-card">
      <div className="philosophy-label">{item.label}</div>
      <p className="philosophy-desc">{item.desc}</p>
    </div>
  );
};

/* ---------- 分享方向 ---------- */
const Topics = () => {
  const topics = [
    { icon: 'layers', title: '产品与设计', desc: '关于产品思维、交互设计、用户体验的观察与实践笔记。' },
    { icon: 'sparkles', title: '学习方法', desc: '如何高效掌握新东西，以及那些让学习更愉快的小技巧。' },
    { icon: 'bolt', title: '效率与工具', desc: '好用的工具、顺手的流程，以及工具背后的做事逻辑。' },
    { icon: 'globe', title: '阅读与思考', desc: '读书笔记、文章摘录，以及那些在脑子里绕了很久的想法。' },
    { icon: 'heart', title: '生活方式', desc: '关于节奏、专注、身心健康，以及如何认真地过日子。' },
    { icon: 'shield', title: '方法论', desc: '从具体事情里抽出来的通用原则，有时好用，有时也需要被推翻。' },
  ];

  return (
    <section id="topics" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="未来会写什么"
          title="几个持续关注的方向"
          desc="目前还在整理阶段，先把感兴趣的方向列在这里。内容会一篇一篇地补上。"
        />
        <div className="features-grid">
          {topics.map((t, i) => (
            <FeatureCard key={i} icon={t.icon} title={t.title} desc={t.desc} delay={(i % 3) * 80} />
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- 写作空状态 ---------- */
const WritingEmpty = () => {
  const ref = useReveal();
  return (
    <section id="writing" className="section">
      <div className="container">
        <SectionHeader
          eyebrow="文章与笔记"
          title="正在认真筹备中"
          desc="我希望第一篇发出来的内容，是值得你花时间读的。所以还需要一点时间。"
        />
        <div ref={ref} className="reveal glass-card empty-state-card">
          <div className="empty-state-glow"></div>
          <div className="empty-state-icon">
            <Icon name="sparkles" size={28} strokeWidth={1.5} />
          </div>
          <h3 className="empty-state-title">第一片叶子，正在生长</h3>
          <p className="empty-state-desc">
            知识库目前还处于搭建和整理阶段，文章会陆续发布。
            <br />
            如果你愿意等一等，可以关注公众号，第一时间收到更新提醒。
          </p>
          <a href="#subscribe" className="btn btn-glass">
            关注公众号，获取更新
            <Icon name="arrowRight" size={16} />
          </a>

          <div className="empty-skeleton">
            {[0, 1, 2].map((i) => (
              <div key={i} className="empty-skeleton-row">
                <div className="empty-skeleton-dot"></div>
                <div className="empty-skeleton-line line-long"></div>
                <div className="empty-skeleton-line line-short"></div>
              </div>
            ))}
            <div className="empty-skeleton-fade"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- 订阅 / 二维码 ---------- */
const Subscribe = () => {
  const ref = useReveal();
  return (
    <section id="subscribe" className="section subscribe-section">
      <div className="container">
        <div ref={ref} className="reveal subscribe-grid">
          <div className="subscribe-text">
            <div className="section-eyebrow">关注与订阅</div>
            <h2 className="subscribe-title">
              第一时间
              <br />
              <span className="gradient-text">收到新内容</span>
            </h2>
            <p className="subscribe-desc">
              公众号是主要的更新通知渠道。每有新的文章发布，都会在那里同步推送。
              扫码关注，不会错过任何一篇。
            </p>
            <ul className="subscribe-perks">
              <li>
                <Icon name="check" size={16} strokeWidth={2} />
                新文章第一时间推送
              </li>
              <li>
                <Icon name="check" size={16} strokeWidth={2} />
                不定期的随想与摘录
              </li>
              <li>
                <Icon name="check" size={16} strokeWidth={2} />
                安静更新，不打扰
              </li>
            </ul>
          </div>

          <div className="glass-card qr-card">
            <div className="qr-glow"></div>
            <div className="qr-image-wrap">
              <img src={QR_CODE_URL} alt="微信公众号二维码" />
            </div>
            <div className="qr-label">
              <Icon name="sparkles" size={14} />
              微信公众号
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------- 主 App ---------- */
const App = () => {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <Philosophy />
        <Topics />
        <WritingEmpty />
        <Subscribe />
      </main>
      <Footer onAboutClick={() => setModalOpen(true)} />

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title="支持者 / Supporters"
        subtitle="感谢每一位陪伴知识库成长的朋友"
      >
        <div className="supporters-grid">
          {SUPPORTERS.map((s, i) => (
            <div key={i} className="supporter-card">
              <SupporterAvatar name={s.name} avatarUrl={s.avatar} />
              <div className="supporter-name">{s.name}</div>
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
};

/* 挂载 */
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
