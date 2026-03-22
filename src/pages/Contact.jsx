import { Mail, Send, MessageSquare } from 'lucide-react';

const Contact = () => {
  return (
    <div className="animate-fade-in container section">
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <div className="badge" style={{ marginBottom: '1rem' }}>Feedback</div>
        <h2>Contact & Feedback</h2>
        <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>
          저의 포트폴리오를 읽어주셔서 감사합니다. 궁금한 점이나 피드백이 있다면 언제든 남겨주세요!
        </p>
      </div>

      <div style={{
        maxWidth: '700px',
        margin: '0 auto',
        padding: '3rem',
        background: 'var(--surface-color)',
        borderRadius: 'var(--radius-lg)',
        boxShadow: 'var(--shadow-md)',
        border: '1px solid var(--border-color)'
      }}>
        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => { e.preventDefault(); alert('피드백이 성공적으로 전송되었습니다!'); }}>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Name (이름)</label>
              <input type="text" placeholder="입학 사정관님 또는 선생님" style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                outline: 'none',
                fontFamily: 'inherit'
              }} required />
            </div>
            <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Email / Affiliation (이메일 및 소속)</label>
              <input type="email" placeholder="example@school.edu" style={{
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                border: '1px solid var(--border-color)',
                outline: 'none',
                fontFamily: 'inherit'
              }} />
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <label style={{ fontWeight: 600, fontSize: '0.9rem' }}>Message (피드백 내용)</label>
            <textarea placeholder="질문이나 피드백을 자유롭게 남겨주세요." rows={6} style={{
              padding: '0.75rem 1rem',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              outline: 'none',
              fontFamily: 'inherit',
              resize: 'vertical'
            }} required></textarea>
          </div>

          <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start', marginTop: '1rem', width: '100%' }}>
            <Send size={18} /> Send Feedback 
          </button>
        </form>
      </div>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '3rem', 
        marginTop: '4rem',
        color: 'var(--text-muted)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Mail size={20} /> haemi.student@example.com
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <MessageSquare size={20} /> Github /haemi-dev
        </div>
      </div>
    </div>
  );
};

export default Contact;
