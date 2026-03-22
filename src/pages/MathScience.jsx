import { Infinity, Microscope } from 'lucide-react';

const MathScience = () => {
  return (
    <div className="animate-fade-in container section">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div className="badge" style={{ marginBottom: '1rem' }}>Research Log</div>
        <h2>Math & Science Log</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          단순한 공식 암기를 넘어, 실제 개발 프로젝트에 원리를 적용하고 과학적 뉴스를 분석하며 깊이 있는 탐구를 진행합니다.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '4rem' }}>
        {/* Math Section */}
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-blue)' }}>
            <Infinity size={28} /> Math Exploration
          </h3>
          <div className="card" style={{ marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>학습 가디언 앱의 보상 시스템에 적용된 확률 계산</h4>
            <p style={{ color: 'var(--text-main)', marginBottom: '1rem', lineHeight: '1.8' }}>
              <strong>배경:</strong> 사용자가 목표를 달성할 때마다 일정한 확률로 특별한 보상을 지급하는 시스템을 기획했습니다.<br/>
              <strong>탐구:</strong> 독립시행의 정리와 이항분포를 활용하여 사용자가 10회 미션을 성공했을 때 최소 1번 이상 희귀 보상을 받을 확률을 95%로 맞추기 위한 각 1회 성공 확률 <span style={{ fontFamily: 'monospace' }}>p</span>를 역산했습니다.<br/>
              <strong>도출:</strong> <br/>
              <span style={{ display: 'block', background: 'var(--accent-light)', padding: '1rem', borderRadius: '8px', margin: '0.5rem 0', fontFamily: 'monospace' }}>
                1 - (1 - p)^10 = 0.95 <br/>
                (1 - p)^10 = 0.05 <br/>
                p ≈ 0.258
              </span>
              <strong>결과:</strong> 확률론을 단순히 수학 교과서에 머물지 않고 실제 프로덕트 기획(Gamification)에 적용하며 수학의 실용성을 체감했습니다.
            </p>
          </div>
        </div>

        {/* Science Section */}
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-blue)' }}>
            <Microscope size={28} /> Science Exploration
          </h3>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <h4 style={{ fontSize: '1.2rem' }}>블루라이트와 서카디안 리듬(일주기 리듬)에 대한 분석</h4>
              <span className="badge">과학 뉴스 분석</span>
            </div>
            <p style={{ color: 'var(--text-main)', marginBottom: '1rem', lineHeight: '1.8' }}>
              <strong>계기:</strong> 앱 유저 피드백 중 "야간 사용 시 시력이 저하되는 느낌이다"라는 의견에서 출발.<br/>
              <strong>조사:</strong> 네이처지(Nature) 등 과학 아티클을 참고하여 블루라이트(400~500nm 파장)가 망막의 멜라놉신 신경절 세포를 자극해 멜라토닌 분비를 억제하는 기전을 조사했습니다.<br/>
              <strong>적용:</strong> 이를 기반으로 학습 앱에 저녁 10시 이후 자동 다크모드/블루라이트 차단 필터가 적용되도록 개선했습니다. 기술과 인체(생물학)의 상호작용을 고려하는 UX/UI의 중요성을 깨달았습니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MathScience;
