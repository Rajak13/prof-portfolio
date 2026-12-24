import { useState } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolio';

interface MarqueePill {
  name: string;
  badge: string;
  color: string;
  ink?: string;
}

const MARQUEE_ROWS: { speed: string; reverse?: boolean; items: MarqueePill[] }[] = [
  {
    speed: '26s',
    items: [
      { name: 'React', badge: 'RC', color: '#0ea5e9' },
      { name: 'Next.js', badge: 'NX', color: '#141110' },
      { name: 'TypeScript', badge: 'TS', color: '#3178c6' },
      { name: 'JavaScript', badge: 'JS', color: '#f7df1e', ink: '#141110' },
      { name: 'Tailwind CSS', badge: 'TW', color: '#06b6d4' },
    ],
  },
  {
    speed: '32s',
    reverse: true,
    items: [
      { name: 'PostgreSQL', badge: 'PG', color: '#336791' },
      { name: 'Node.js', badge: 'ND', color: '#3c873a' },
      { name: 'Express.js', badge: 'EX', color: '#141110' },
      { name: 'Django', badge: 'DJ', color: '#092e20' },
      { name: 'FastAPI', badge: 'FA', color: '#009688' },
    ],
  },
  {
    speed: '28s',
    items: [
      { name: 'Socket.io', badge: 'IO', color: '#141110' },
      { name: 'Django Channels', badge: 'WS', color: '#0f766e' },
      { name: 'Redux Toolkit', badge: 'RX', color: '#764abc' },
      { name: 'React Query', badge: 'RQ', color: '#ff4154' },
      { name: 'Zustand', badge: 'ZS', color: '#78350f' },
    ],
  },
  {
    speed: '34s',
    reverse: true,
    items: [
      { name: 'Python', badge: 'PY', color: '#3776ab' },
      { name: 'SQL', badge: 'SQ', color: '#4f7df3' },
      { name: 'Zod', badge: 'ZD', color: '#3068b7' },
      { name: 'JWT / OAuth 2.0', badge: 'AU', color: '#65db6c', ink: '#141110' },
      { name: 'next-intl', badge: 'I18', color: '#9b63e6' },
    ],
  },
  {
    speed: '30s',
    items: [
      { name: 'AWS', badge: 'AW', color: '#ff9900', ink: '#141110' },
      { name: 'Vercel', badge: 'VC', color: '#141110' },
      { name: 'Render', badge: 'RN', color: '#46e3b7', ink: '#141110' },
      { name: 'Git & GitHub', badge: 'GT', color: '#f05032' },
      { name: 'pytest', badge: 'PT', color: '#0a9edc' },
    ],
  },
];

export function SkillsView({ accentColor }: { accentColor: string }) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  return (
    <div className="skills-split">
      {/* Left: Clean Editorial Spec Index */}
      <div className="skills-left">
        <span className="section-page__eyebrow" style={{ color: accentColor }}>
          04 / Technical Stack
        </span>
        <h1 className="skills-giant">Skills</h1>

        <div className="skills-columns">
          {PORTFOLIO_CONFIG.skills.map((group) => (
            <div key={group.group} className="skills-group">
              <h2 className="skills-group__title">{group.group}</h2>
              <ul className="skills-group__list">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className={`skills-group__item${
                      hoveredSkill && item.toLowerCase().includes(hoveredSkill.toLowerCase())
                        ? ' is-highlighted'
                        : ''
                    }`}
                    onMouseEnter={() => setHoveredSkill(item.split(' ')[0])}
                    onMouseLeave={() => setHoveredSkill(null)}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Right: Multi-Row Alternating Marquee of Pill Badges */}
      <div className="skills-marquee-col" aria-label="Technical skills showcase">
        {MARQUEE_ROWS.map((row, idx) => {
          const loop = [...row.items, ...row.items];
          return (
            <div key={idx} className="skills-row-wrap">
              <div
                className={`skills-row${row.reverse ? ' is-reverse' : ''}`}
                style={{ animationDuration: row.speed }}
              >
                {loop.map((pill, i) => {
                  const isMatch =
                    hoveredSkill &&
                    pill.name.toLowerCase().includes(hoveredSkill.toLowerCase());
                  return (
                    <span
                      key={`${pill.name}-${i}`}
                      className={`skill-pill${isMatch ? ' is-highlighted' : ''}`}
                      onMouseEnter={() => setHoveredSkill(pill.name.split(' ')[0])}
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <span className="skill-pill__name">{pill.name}</span>
                      <span
                        className="skill-pill__badge"
                        style={{
                          background: pill.color,
                          color: pill.ink ?? '#ffffff',
                        }}
                      >
                        {pill.badge}
                      </span>
                    </span>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
