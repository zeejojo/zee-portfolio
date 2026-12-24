"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { IoCopyOutline } from "react-icons/io5";
import dynamic from "next/dynamic";

const Lottie = dynamic(() => import("react-lottie"), {
  ssr: false,
});

import { skillCategories } from "@/data";
import { socialMedia } from "@/data";
import Link from "next/link";
import { links } from "@/config";
import animationData from "@/data/confetti.json";
import { cn } from "@/lib/utils";

import { BackgroundGradientAnimation } from "./background-gradient-animation";
import { MagicButton } from "./magic-button";


export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-8 md:grid-cols-6",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  id,
  className,
  title,
  description,
  title2,
  description2,
  img,
  description3,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  id?: number;
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  title2?: string | React.ReactNode;
  description2?: string | React.ReactNode;
  img?: string;
  description3?: string | React.ReactNode;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(links.ownerEmail);
    setCopied(true);
  };

  useEffect(() => {
    if (!copied) return;

    const copyTimeout = setTimeout(() => {
      setCopied(false);
    }, 3500);

    return () => clearTimeout(copyTimeout);
  }, [copied]);

  return (
    <div
      className={cn(
        "group/bento relative row-span-1 flex flex-col justify-between space-y-4 overflow-hidden rounded-3xl border border-white/[0.1] shadow-input transition duration-200 hover:shadow-xl dark:shadow-none",
        className
      )}
      style={{
        background: "rgba(17, 17, 17, 0.69)",
        backgroundColor:
          "linear-gradient(90deg, rgba(4,7,29,1) 0%, rgba(12,14,35,1) 100%)",
      }}
    >
      <div className={cn(id === 6 && "flex justify-center")}>
        <div className="absolute h-full w-full">
          {img && (
            <Image
              width={689}
              height={541}
              src={img}
              alt={img}
              className={cn("object-cover object-center", imgClassName)}
            />
          )}
        </div>

        <div
          className={cn(
            "absolute left-0 -mb-5",
            id === 5 && "w-full opacity-80"
          )}
        >
          {spareImg && (
            <Image
              width={208}
              height={96}
              src={spareImg}
              alt={spareImg}
              className="h-full w-full object-cover object-center"
            />
          )}
        </div>

        {id === 6 && <BackgroundGradientAnimation />}

        <div
          className={cn(
            "relative flex min-h-40 flex-col p-5 px-5 transition duration-200 group-hover/bento:translate-x-2 lg:p-8",
            titleClassName
          )}
        >

          <div className="z-10 max-w-96 font-sans text-lg font-bold lg:text-3xl">
            {title}
          </div>

          {description && (
            <div className="z-10 font-sans text-sm font-semibold text-[#c1c2d3] md:text-xs lg:text-base leading-relaxed">
              {description}
            </div>
          )}

          {title2 && (
            <div className="z-10 max-w-96 font-sans text-lg font-bold lg:text-3xl mt-6">
              {title2}
            </div>
          )}

          {description2 && (
            <div className="z-10 font-sans text-sm font-semibold text-[#c1c2d3] md:text-xs lg:text-base whitespace-pre-line mt-2 leading-relaxed">
              {description2}
            </div>
          )}

          {description3 && (
            <div className="z-10 font-sans text-sm font-light text-[#c1c2d3] md:text-xs lg:text-base whitespace-pre-line mt-1 leading-relaxed">
              {description3}
            </div>
          )}

          {id !== 4 && (
            <div className="flex items-center gap-6 md:gap-3 mt-8">
              {socialMedia.map((profile) => (
                <Link
                  key={profile.name}
                  href={profile.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="saturate-120 flex size-7 items-center justify-center rounded-lg border border-black-200 bg-black-100 bg-opacity-75 backdrop-blur-lg backdrop-filter"
                  title={profile.name}
                >
                  <Image
                    src={profile.img}
                    alt={`profile-${profile.name}`}
                    width={5}
                    height={5}
                  />
                </Link>
              ))}
            </div>
          )}



          {id === 4 && (
            <div className="flex flex-col gap-4 mt-4">
              {skillCategories.map((group) => (
                <div key={group.category} className="flex flex-col gap-2">
                  <h3 className="text-sm font-bold text-white">
                    {group.category}
                  </h3>

                  <div className="flex flex-wrap items-center gap-4">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="flex items-center justify-center"
                        title={skill.name}
                      >
                        <Image
                          src={skill.img}
                          alt={skill.name}
                          width={36}
                          height={36}
                          className="h-9 w-9 object-contain"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}





          {id === 6 && (
            <div className="group relative mt-5">
              <button
                tabIndex={-1}
                className="pointer-events-none absolute -bottom-5 right-0 cursor-default"
              >
                <Lottie
                  options={{
                    loop: copied,
                    autoplay: copied,
                    animationData,
                    rendererSettings: {
                      preserveAspectRatio: "xMidYMid slice",
                    },
                  }}
                />
              </button>

              <MagicButton
                title={copied ? "Email copied!" : "Copy my email"}
                icon={<IoCopyOutline />}
                otherClasses="!bg-[#161a31]"
                handleClick={handleCopy}
                asChild
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
