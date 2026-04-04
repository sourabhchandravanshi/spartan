import React, { useEffect, useRef } from 'react';
import { useInView, animate } from 'framer-motion';

const CountUp = ({ from = 0, to, duration = 1.8, className = '', suffix = '' }) => {
  const nodeRef = useRef();
  const isInView = useInView(nodeRef, { once: true, margin: "-50px" });
  
  // Clean the "to" value if it's a string with commas
  const finalValue = typeof to === 'string' ? parseInt(to.replace(/,/g, ''), 10) : to;

  useEffect(() => {
    if (!isInView) return;

    const node = nodeRef.current;
    
    const controls = animate(from, finalValue, {
      duration: duration,
      ease: [0.22, 1, 0.36, 1], // Premium Ease Out
      onUpdate: (value) => {
        if (node) {
          node.textContent = Math.floor(value).toLocaleString() + suffix;
        }
      },
    });

    return () => controls.stop();
  }, [isInView, from, finalValue, duration, suffix]);

  return (
    <span 
      ref={nodeRef} 
      className={className}
      style={{ display: 'inline-block', fontVariantNumeric: 'tabular-nums' }}
    >
      {from + suffix}
    </span>
  );
};

export default CountUp;