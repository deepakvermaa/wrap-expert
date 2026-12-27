import React, { useState, useEffect } from 'react';

/**
 * TypewriterText creates an animated typing, pause, and backspacing effect
 * for dynamic manufacturing guarantees and product highlights in earthy editorial styling.
 */
export default function TypewriterText({
  words = [
    'In-House High-Speed Rewinding Units',
    'Aluminium Foil Jumbo Coils & Bare Rolls',
    'Certified Food-Grade OGR Butter Paper',
    'Guaranteed 72 Metres Full Length',
    'Exact 1.000 Kg Honest Net Weight'
  ],
  typingSpeed = 65,
  deletingSpeed = 30,
  pauseDelay = 1800
}) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullWord = words[currentWordIndex];
    let timer;

    if (!isDeleting) {
      if (currentText.length < fullWord.length) {
        timer = setTimeout(() => {
          setCurrentText(fullWord.substring(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, pauseDelay);
      }
    } else {
      if (currentText.length > 0) {
        timer = setTimeout(() => {
          setCurrentText(fullWord.substring(0, currentText.length - 1));
        }, deletingSpeed);
      } else {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      }
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseDelay]);

  return (
    <span className="inline-flex items-center flex-wrap">
      <span className="text-[#8C6040] font-editorial italic font-semibold tracking-normal underline decoration-[#D4C3AE] decoration-2 underline-offset-4">
        {currentText}
      </span>
      <span className="inline-block w-0.5 h-[1em] bg-[#A47551] ml-1.5 animate-pulse" />
    </span>
  );
}
