
"use client";

import { useEffect, useState } from "react";

interface IntroScreenProps {
  onComplete: () => void;
}

const FULL_NAME = "CZYLLE JOHANNE MAGPANTAY";
const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&";

function generateEncryptedName() {
  return FULL_NAME.split("").map((char) =>
    char === " "
      ? " "
      : CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)]
  );
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  const [encryptedChars, setEncryptedChars] = useState(generateEncryptedName);
  const [lockedCount, setLockedCount] = useState(0);

  useEffect(() => {
    let decryptInterval: ReturnType<typeof setInterval> | undefined;
    let finishTimer: ReturnType<typeof setTimeout> | undefined;

    const scrambleInterval = setInterval(() => {
      setEncryptedChars(generateEncryptedName());
    }, 65);

    const decryptTimer = setTimeout(() => {
      clearInterval(scrambleInterval);

      let current = 0;

      decryptInterval = setInterval(() => {
        current++;

        setEncryptedChars(generateEncryptedName());
        setLockedCount(current);

        if (current >= FULL_NAME.length) {
          if (decryptInterval) clearInterval(decryptInterval);

          finishTimer = setTimeout(() => {
            onComplete();
          }, 500);
        }
      }, 65);
    }, 650);

    return () => {
      clearInterval(scrambleInterval);
      clearTimeout(decryptTimer);

      if (decryptInterval) clearInterval(decryptInterval);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black">
      <h1 className="intro-name">
        {FULL_NAME.split("").map((char, index) => (
          <span
            key={index}
            className={char === " " ? "char-space" : "char"}
          >
            {index < lockedCount ? char : encryptedChars[index]}
          </span>
        ))}
      </h1>

      <style jsx>{`
        @import url("https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@500;600;700&display=swap");

        .intro-name {
          width: 100%;
          padding: 0 16px;
          margin: 0;
          font-family: "Pixelify Sans", monospace;
          font-size: 2rem;
          font-weight: 600;
          letter-spacing: 0.04em;
          line-height: 1.5;
          text-align: center;
          white-space: nowrap;
          color: #00bfff;
          text-shadow: 0 0 8px rgba(0, 191, 255, 0.3);
        }

        .char {
          display: inline-block;
          width: 0.76em;
          text-align: center;
        }

        .char-space {
          display: inline-block;
          width: 0.42em;
        }

        @media (max-width: 600px) {
          .intro-name {
            font-size: 0.85rem;
            letter-spacing: 0.02em;
          }
        }
      `}</style>
    </div>
  );
}
