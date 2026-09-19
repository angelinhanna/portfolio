import React, { useState, useEffect, useMemo } from 'react';
import './TypingText.css';

const PHRASES = [
  { full: 'Final Year Computer Science Student', accent: 'Final Year' },
  { full: 'Full Stack Developer', accent: 'Full Stack' },
  { full: 'Java & DSA Enthusiast', accent: 'Java & DSA' },
  { full: 'AI/ML Explorer', accent: 'AI/ML' },
  { full: 'Problem Solver', accent: 'Problem' },
  { full: 'Software Developer', accent: 'Software' },
];

const TypingText = ({ phrases = PHRASES, typeSpeed = 55, deleteSpeed = 32, holdMs = 2200 }) => {
  const [index, setIndex] = useState(0);
  const [chars, setChars] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const phrase = phrases[index];
  const display = phrase.full.slice(0, chars);

  useEffect(() => {
    let timer;

    if (!deleting && chars === phrase.full.length) {
      timer = setTimeout(() => setDeleting(true), holdMs);
    } else if (deleting && chars === 0) {
      timer = setTimeout(() => {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      }, 280);
    } else {
      const speed = deleting ? deleteSpeed : typeSpeed;
      timer = setTimeout(() => {
        setChars((c) => c + (deleting ? -1 : 1));
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [chars, deleting, phrase.full.length, phrases.length, typeSpeed, deleteSpeed, holdMs]);

  const rendered = useMemo(() => {
    const accentLen = phrase.accent.length;
    const accentPart = display.slice(0, Math.min(chars, accentLen));
    const restPart = display.slice(accentLen);

    return (
      <>
        {accentPart && <span className="typing-accent">{accentPart}</span>}
        {restPart && <span className="typing-rest">{restPart}</span>}
      </>
    );
  }, [display, chars, phrase.accent]);

  return (
    <span className="typing-text" aria-live="polite" aria-atomic="true">
      {rendered}
      <span className={`typing-caret ${deleting ? 'deleting' : ''}`} aria-hidden="true" />
    </span>
  );
};

export default TypingText;
