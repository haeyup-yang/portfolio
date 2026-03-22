import { Smartphone, Target, Timer, Trophy, CheckCircle, PenTool } from 'lucide-react';

const Project = () => {
  return (
    <div className="animate-fade-in container section">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div className="badge" style={{ marginBottom: '1rem' }}>Major Project</div>
        <h2>학습 가디언 (Learning Guardian)</h2>
        <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
          친구들이 목표를 세워도 작심삼일에 그치는 문제를 해결하기 위해 기획하고 개발한 <strong>자기주도 학습 플래너 앱</strong>입니다. 기술적 호기심을 넘어 사용자의 '문제를 발견'하고 '논리적 해결책'을 제시했습니다.
        </p>
      </div>

      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '4rem'
      }}>
        {/* Core Features */}
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Target style={{ color: 'var(--primary-blue)' }} /> 주요 기능 (Core Features)
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem'
          }}>
            <div className="card">
              <Timer size={28} style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Pomodoro Timer</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                집중력을 극대화하기 위해 뽀모도로 기법(25분 집중, 5분 휴식)을 적용한 타이머. 화면 잠금 기능을 구현하여 스마트폰 방해요소를 차단했습니다.
              </p>
            </div>
            <div className="card">
              <PenTool size={28} style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Digital Note</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                오답 노트를 스마트폰으로 촬영하여 DB로 관리하는 기능. 태그별로 분류하여 약점을 쉽게 파악할 수 있도록 했습니다.
              </p>
            </div>
            <div className="card">
              <Trophy size={28} style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Gamification Reward</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                동기부여 이론을 적용하여, 목표 달성 시 경험치를 얻고 캐릭터를 성장시키는 게임 요소를 도입했습니다. (수학적 확률 적용)
              </p>
            </div>
            <div className="card">
              <Target size={28} style={{ color: 'var(--primary-blue)', marginBottom: '1rem' }} />
              <h4 style={{ marginBottom: '0.5rem' }}>Hierarchical Goals</h4>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                일/주/월 단위의 계층적 목표 수립 알고리즘. 상위 목표를 달성하기 위한 하위 목표 진척도를 시각적으로 보여줍니다.
              </p>
            </div>
          </div>
        </div>

        {/* Challenge & Learnings */}
        <div style={{ background: 'var(--surface-color)', padding: '3rem', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)' }}>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <CheckCircle style={{ color: 'var(--primary-blue)' }} /> 성과 및 배운 점
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>1. 기술적 오류 해결 경험</h4>
              <p style={{ color: 'var(--text-muted)' }}>
                초기에는 타이머 백그라운드 실행 시 OS 정책으로 인해 시간이 맞지 않는 이슈가 발생했습니다. 생명주기(Lifecycle)에 대한 개념을 새롭게 학습하고, 
                앱이 백그라운드로 갈 때 타임스탬프를 저장하고 다시 포그라운드로 올 때 시간차를 계산하는 방식으로 알고리즘을 수정하여 해결했습니다.
              </p>
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--primary-blue)' }}>2. 데이터 기반의 피드백 반영</h4>
              <p style={{ color: 'var(--text-muted)' }}>
                친구들에게 베타 테스트를 진행했을 때, '밤에 사용할 때 눈이 부시다'는 의견을 받았습니다. 과학 잡지에서 읽은 블루라이트 시력 저하 이슈를 떠올리며 
                즉각적으로 다크 모드를 기획하고 CSS 변수를 활용해 구현했습니다. 이 과정에서 개발자와 사용자의 관점 차이를 이해하게 되었습니다.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Project;
