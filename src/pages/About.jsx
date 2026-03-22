import { User, Code2, BookHeart, Brain, Award } from 'lucide-react';

const About = () => {
  return (
    <div className="animate-fade-in container section">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div className="badge" style={{ marginBottom: '1rem' }}>Identity</div>
        <h2>About Me</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          문제를 끝까지 해결하는 집요함과, 다양한 분야를 넘나드는 융합적 사고를 지닌 개발자 꿈나무입니다.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'start' }}>
        {/* Left Column: Identity & Skills */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <User style={{ color: 'var(--primary-blue)' }} /> Core Identity
            </h3>
            <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem', color: 'var(--text-muted)' }}>
              <li><strong>문제 해결의 집요함:</strong> 해결되지 않는 버그나 수학 문제를 마주했을 때, 밤을 새워가며 원인을 분석하고 해결하는 끈기를 가졌습니다.</li>
              <li><strong>융합적 사고:</strong> 과학적 원리를 코딩에 적용하거나, 인문학적 질문을 수식으로 풀어보는 등 경계 없는 사고를 지향합니다.</li>
              <li><strong>사용자 중심의 기획:</strong> 단순히 기술을 구현하는 것을 넘어 '왜 필요한가'를 고민하며 실생활의 불편함을 개선합니다.</li>
            </ul>
          </div>

          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
              <Code2 style={{ color: 'var(--primary-blue)' }} /> Skill Stack
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              {['Python', 'JavaScript', 'React', 'HTML/CSS', 'C++'].map(skill => (
                <span key={skill} style={{
                  padding: '0.5rem 1rem',
                  backgroundColor: 'var(--accent-light)',
                  color: 'var(--primary-blue)',
                  borderRadius: '12px',
                  fontWeight: 600,
                  fontSize: '0.9rem'
                }}>{skill}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Interests & Future */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Brain style={{ color: 'var(--primary-blue)' }} /> Fields of Interest
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>📐 수학 (Math)</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>기하학의 시각적 패턴과 수론의 논리적 증명 과정에 깊은 흥미를 느낍니다.</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>🔭 과학 (Science)</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>물리학의 법칙을 통해 세상을 이해하고, 천문학을 통해 우주의 원리를 배웁니다.</p>
              </div>
              <div>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.25rem' }}>📚 독서 (Reading)</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>인문학, 과학 철학 도서를 통해 기술이 사회에 미치는 영향과 윤리에 대해 고민합니다.</p>
              </div>
            </div>
          </div>

          <div className="card" style={{ borderLeft: '4px solid var(--primary-blue)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Award style={{ color: 'var(--primary-blue)' }} /> Vision
            </h3>
            <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>
              "고등학교에 진학하여 심도 있는 알고리즘 연구와 데이터 과학을 학습하고, 수학적 모델링을 기반으로 사회 문제를 해결하는 소프트웨어 엔지니어로 성장하고 싶습니다."
            </p>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 900px) {
          .container > div:nth-child(2) {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default About;
