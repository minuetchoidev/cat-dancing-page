import { useState, useEffect } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/animations.css';

function DancingCat() {
  const [isDancing, setIsDancing] = useState(true);
  const [speed, setSpeed] = useState('normal');
  const [danceStyle, setDanceStyle] = useState('default');
  const [catSize, setCatSize] = useState('medium');

  const toggleDance = () => {
    setIsDancing(!isDancing);
  };

  const resetControls = () => {
    setIsDancing(true);
    setSpeed('normal');
    setDanceStyle('default');
    setCatSize('medium');
  };

  // 키보드 네비게이션 지원 (스페이스바로 토글)
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space' && event.target.tagName !== 'BUTTON' && event.target.tagName !== 'SELECT') {
        event.preventDefault();
        toggleDance();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [isDancing]);

  const getSpeedClass = () => {
    switch(speed) {
      case 'slow': return 'speed-slow';
      case 'fast': return 'speed-fast';
      default: return '';
    }
  };

  const getDanceStyleClass = () => {
    switch(danceStyle) {
      case 'spin': return 'dance-spin';
      case 'jump': return 'dance-jump';
      case 'shake': return 'dance-shake';
      case 'wave': return 'dance-wave';
      default: return 'dancing';
    }
  };

  const getSizeClass = () => {
    switch(catSize) {
      case 'small': return 'size-small';
      case 'large': return 'size-large';
      default: return '';
    }
  };

  return (
    <div className="dancing-cat-container">
      <div className="stage">
        <img
          src={catImage}
          alt={isDancing ? '춤추는 고양이' : '멈춘 고양이'}
          className={`cat ${getSizeClass()} ${isDancing ? getDanceStyleClass() : ''} ${getSpeedClass()}`}
          role="img"
        />
      </div>

      <div className="controls-panel">
        <button
          className="control-button primary"
          onClick={toggleDance}
          aria-label={isDancing ? '애니메이션 멈추기' : '애니메이션 시작하기'}
          aria-pressed={isDancing}
        >
          {isDancing ? '⏸ 멈추기' : '▶ 춤추기'}
        </button>

        <div className="advanced-controls">
          <div className="control-group">
            <label htmlFor="speed-select">⚡ 속도:</label>
            <select
              id="speed-select"
              value={speed}
              onChange={(e) => setSpeed(e.target.value)}
              className="control-select"
            >
              <option value="slow">느리게</option>
              <option value="normal">보통</option>
              <option value="fast">빠르게</option>
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="style-select">💃 춤 스타일:</label>
            <select
              id="style-select"
              value={danceStyle}
              onChange={(e) => setDanceStyle(e.target.value)}
              className="control-select"
            >
              <option value="default">기본</option>
              <option value="spin">빙글빙글</option>
              <option value="jump">점프</option>
              <option value="shake">흔들기</option>
              <option value="wave">웨이브</option>
            </select>
          </div>

          <div className="control-group">
            <label htmlFor="size-select">📏 크기:</label>
            <select
              id="size-select"
              value={catSize}
              onChange={(e) => setCatSize(e.target.value)}
              className="control-select"
            >
              <option value="small">작게</option>
              <option value="medium">보통</option>
              <option value="large">크게</option>
            </select>
          </div>
        </div>

        <button
          className="control-button reset"
          onClick={resetControls}
          aria-label="모든 설정 초기화"
        >
          🔄 초기화
        </button>
      </div>

      <h1 className="title">춤추는 고양이 🐱</h1>
      <p className="subtitle">
        다양한 옵션으로 고양이를 제어해보세요!
      </p>
    </div>
  );
}

export default DancingCat;
