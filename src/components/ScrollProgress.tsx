import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const update = () => {
      const scrollTop = document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      setHeight(scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0);
    };
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div
      className="scroll-progress"
      style={{ height: `${height}%` }}
      role="progressbar"
      aria-valuenow={height}
      aria-valuemin={0}
      aria-valuemax={100}
    />
  );
}
