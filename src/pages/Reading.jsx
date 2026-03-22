import { Bookmark, Scale, Library } from 'lucide-react';

const Reading = () => {
  return (
    <div className="animate-fade-in container section">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div className="badge" style={{ marginBottom: '1rem' }}>Library</div>
        <h2>Reading Diary</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          단순한 지식 습득을 넘어, 기술의 윤리성과 수학적 사고의 본질에 대해 고민하는 인문학적 소양을 기르고 있습니다.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {/* Core Review 1 */}
        <div className="card" style={{ borderLeft: '4px solid var(--primary-blue)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Scale style={{ color: 'var(--primary-blue)' }} /> 과학 기술과 윤리
          </h3>
          <div style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '1.2rem' }}>『멋진 신세계』를 읽고</h4>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>과학/인문 융합 비평</span>
          </div>
          <p style={{ color: 'var(--text-main)', lineHeight: '1.8' }}>
            "효율성과 행복이 최고 가치로 여겨지는 사회에서, 인간의 주체성은 어떤 의미를 가질까?"라는 질문을 던져보았습니다.<br/> 
            앱을 개발하며 알고리즘으로 사용자의 행동을 유도(Nudge)하는 과정에서, 이것이 진정으로 사용자의 성장을 돕는 것인지 아니면 시스템의 의도대로 조종하는 것인지 고민하게 되었습니다. 개발자가 갖춰야 할 것은 뛰어난 코딩 실력뿐 아니라, 자신이 만든 알고리즘이 사회에 미칠 파급력을 가늠할 수 있는 <b>철학적 윤리성</b>임을 깨달았습니다.
          </p>
        </div>

        {/* Core Review 2 */}
        <div className="card" style={{ borderLeft: '4px solid var(--secondary-blue)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Library style={{ color: 'var(--primary-blue)' }} /> 수학적 사고의 중요성
          </h3>
          <div style={{ marginBottom: '1rem' }}>
            <h4 style={{ fontSize: '1.2rem' }}>『부분과 전체』를 읽고</h4>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>수학/철학 융합 비평</span>
          </div>
          <p style={{ color: 'var(--text-main)', lineHeight: '1.8' }}>
            하이젠베르크의 대화를 통해, 수학이 단순히 계산의 도구가 아니라 <b>자연의 구조를 이해하기 위한 언어</b>라는 사실을 배웠습니다.<br/>
            프로그래밍 언어의 기저에도 철저한 논리학과 이산수학이 깔려있듯, 세상을 이해하고 모델링하는 가장 강력한 무기는 다름 아닌 수학적 사고임을 느꼈습니다.
          </p>
        </div>

        {/* Reading List */}
        <div>
          <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--primary-blue)' }}>
            <Bookmark size={24} /> Recommended Reading List
          </h3>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1rem'
          }}>
            {[
              { field: '과학', title: '이기적 유전자', author: '리처드 도킨스' },
              { field: '수학', title: '수학의 확실성', author: '모리스 클라인' },
              { field: '인문', title: '정의란 무엇인가', author: '마이클 샌델' },
              { field: 'IT', title: '클린 코드 (Clean Code)', author: '로버트 C. 마틴' }
            ].map((book, i) => (
              <div key={i} style={{ padding: '1.5rem', background: 'var(--surface-color)', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                <div className="badge" style={{ marginBottom: '0.5rem', fontSize: '0.75rem' }}>{book.field}</div>
                <h4 style={{ fontSize: '1rem', marginBottom: '0.25rem' }}>{book.title}</h4>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{book.author}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reading;
