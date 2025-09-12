'use client';

import Image from 'next/image';
import { ArrowRightCircle } from 'lucide-react';
import NoResults from '../header/common/search/no-results';
import { H1 } from '../ui/h';
import { ButtonData } from './button';
import { VideoData } from './video';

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

export function Hero({ headline, main_button, image }: HeroProps) {
  // Split headline by line breaks to handle formatting
  const headlineParts = headline.split('\n').filter((part) => part.trim() !== '');

  return (
    <>
      <div className="relative mb-70 md:mb-20 mt-[-44] md:mt-0 h-[300px] max-h-[400px] md:h-[500px] md:max-h-[600px]">
        <Image
          className="absolute top-0 left-0 z-1 hidden md:block h-full w-[420px]"
          src="/images/stage-component-left-bc-geometric-black.png"
          alt="Geometric left background black"
          width={420}
          height={600}
        />
        <Image className="object-cover h-full" src={image.filename} alt={image.alt || 'Hero image'} fill />
        <Image
          src="/images/stage-component-geometric-left-orange-blue-homepage.png"
          className="absolute hidden md:block left-[-20px] lg:left-0  bottom-[20px] lg:bottom-[-120px] w-[90px] lg:w-[120px] h-[140px] lg:h-[160px] z-2"
          alt="Geometric left blue"
          width={130}
          height={231}
        />
        <Image
          src="/images/stage-component-geometric-mobile-left-black.png"
          className="absolute z-2 block md:hidden bottom-[-20px] left-0"
          alt="Geometric left blue"
          width={60}
          height={80}
        />

        <Image
          className="absolute top-0 right-0 z-2 hidden md:block h-[240px] w-[240px]"
          src="/images/stage-component-geometric-right-text-image-orange.png"
          alt="Geometric right background black"
          width={240}
          height={240}
        />
        <div className="relative px-4 py-10 md:py-60 bottom-[-300] md:bottom-0 bg-black md:bg-transparent">
          <div className="relative z-1 top-0 left-0  w-[90%] h-full pt-[45px] pl-0 pb-0 pr-[75px] bg-transparent">
            <H1 className="text-4xl md:text-5xl text-white mb-4">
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
                      <span className="text-orange-500">{accentText}</span>
                      <br />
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
            </H1>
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
      </div>
    </>
  );
}

export default Hero;
