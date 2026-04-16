import { useEffect } from 'react';

const useSideBackground = (topOffset = '56px') => {
  useEffect(() => {
    // Only inject if there's actual gutter space outside 1200px container
    if (window.innerWidth <= 1200) return;

    const bgUrl = `${process.env.PUBLIC_URL}/assets/background.png`;
    const base = {
      position: 'fixed', top: topOffset, bottom: '0', width: '100px',
      backgroundImage: `url(${bgUrl})`,
      backgroundRepeat: 'repeat', backgroundSize: '320px',
      opacity: '0.25', filter: 'blur(1px)',
      pointerEvents: 'none', zIndex: '49',
    };
    const left = document.createElement('div');
    const right = document.createElement('div');
    left.id = 'side-bg-left';
    right.id = 'side-bg-right';
    Object.assign(left.style, { ...base, left: '0' });
    Object.assign(right.style, { ...base, right: '0' });
    document.body.appendChild(left);
    document.body.appendChild(right);
    return () => {
      ['side-bg-left', 'side-bg-right'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.remove();
      });
    };
  }, [topOffset]);
};

export default useSideBackground;
