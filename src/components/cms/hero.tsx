'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowRightCircle } from 'lucide-react';
import { useBreakpoint } from '@/hooks/useBreakpoint';
import { cn } from '@/lib/utils';
import Button, { ButtonData } from './button';
import Video, { VideoData } from './video';

export interface TextEditorData {
  content: [
    {
      text: string;
      type: string;
      content: [
        {
          text: string;
        },
      ];
    },
  ];
}

interface HeroProps {
  headline: string;
  text: TextEditorData;
  main_button: ButtonData[];
  image: {
    filename: string;
    alt?: string;
  };
  video?: VideoData[];
}

export function Hero({ headline, text, main_button, image, video }: HeroProps) {
  // Split headline by line breaks to handle formatting
  const headlineParts = headline.split('\n').filter((part) => part.trim() !== '');

  return (
    <div
      className="stage-container-container homepage-display-desktop homepageStage mb-24"
      style={{ backgroundImage: image ? `url(${image.filename})` : undefined, cursor: 'pointer' }}
    >
      <Image
        className="stage-container-container-left-bc-geometric"
        src="/images/stage-component-left-bc-geometric-black.png"
        alt="Geometric left background black"
        width={400}
        height={400}
      />
      <div className="stage-container-container-content">
        <div className="stage-container-container-content-elements homepage-elements">
          <h1 className="stage-container-headline bottomSpacing font-bold font-headlines">
            {headlineParts.map((part, index) => {
              // Check if this part contains an accent word (wrapped in special characters)
              const accentMatch = part.match(/\*([^*]+)\*/);
              if (accentMatch) {
                const [fullMatch, accentText] = accentMatch;
                const parts = part.split(fullMatch);
                return (
                  <span key={index}>
                    {index > 0 && <br />}
                    {parts[0]}
                    <span className="accent-orange">{accentText}</span>
                    {parts[1]}
                  </span>
                );
              }
              return (
                <span key={index}>
                  {index > 0 && <br />}
                  {part}
                </span>
              );
            })}
          </h1>
          <img
            src="/images/stage-component-geometric-left-orange-blue-homepage.png"
            className="stage-component-geometric-left-blue-black homepage-geometry"
            alt="Geometric left black"
          />
          {main_button && (
            <a href={main_button[0].link} title={main_button[0].title} className="white-btn-black-background">
              <div className="container-arrow-right">
                <ArrowRightCircle className="bicon bicon-arrow-right-circle mr-4" />
              </div>
              <span className="btn-text">{main_button[0].title}</span>
            </a>
          )}
        </div>
      </div>
      <Image
        className="stage-component-geometric homepage-geometry-right"
        src="/images/stage-component-geometric.png"
        alt=""
        width={320}
        height={320}
      />
    </div>
  );
}

export default Hero;
