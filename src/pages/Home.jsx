import { ArrowRight, Code, BookOpen, BrainCircuit } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, var(--accent-light) 0%, var(--bg-color) 100%)',
        textAlign: 'center',
        paddingTop: '8rem',
        paddingBottom: '6rem'
      }}>
        <div className="container">
          <div className="badge" style={{ marginBottom: '1.5rem' }}>Portfolio 2026</div>
          <h1 style={{ marginBottom: '1.5rem', color: 'var(--primary-blue)' }}>Log-In to My Growth</h1>
          <p style={{ fontSize: '1.25rem', maxWidth: '800px', margin: '0 auto 2.5rem', color: 'var(--text-main)', wordBreak: 'keep-all' }}>
            "수학으로 생각하고, 코딩으로 해결하며, 책으로 세상을 넓히는 양해미입니다."
          </p>
          <p style={{ fontSize: '1.1rem', maxWidth: '700px', margin: '0 auto 3rem', color: 'var(--text-muted)' }}>
            수학·과학적 사고력과 개발 역량, 그리고 독서를 통한 인문학적 소양을 갖춘 융합형 인재로 성장해 나가는 과정을 담았습니다.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/about" className="btn btn-primary">
              Discover My Identity <ArrowRight size={20} />
            </Link>
            <Link to="/project" className="btn btn-outline">
              View Major Project
            </Link>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="section">
        <div className="container">
          <h2>Recent Highlights</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem',
            marginTop: '3rem'
          }}>
            <Link to="/project" className="card" style={{ display: 'block' }}>
              <div style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }}><Code size={32} /></div>
              <h3>학습 가디언 App</h3>
              <p style={{ marginTop: '0.5rem' }}>작심삼일을 해결하기 위한 집중력 향상 및 목표 달성 앱 개발 프로젝트.</p>
            </Link>
            
            <Link to="/math-science" className="card" style={{ display: 'block' }}>
              <div style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }}><BrainCircuit size={32} /></div>
              <h3>Math & Science</h3>
              <p style={{ marginTop: '0.5rem' }}>앱의 보상 시스템에 적용된 확률 계산 및 과학 뉴스 분석 기록.</p>
            </Link>

            <Link to="/reading" className="card" style={{ display: 'block' }}>
              <div style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }}><BookOpen size={32} /></div>
              <h3>Reading Diary</h3>
              <p style={{ marginTop: '0.5rem' }}>기술의 윤리성과 수학적 사고의 중요성을 탐구한 독서 비평 기록.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
