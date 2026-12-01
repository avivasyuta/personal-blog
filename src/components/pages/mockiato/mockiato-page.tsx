'use client';

import { type CSSProperties, type ReactNode, useState } from 'react';
import Image from 'next/image';
import { FiExternalLink, FiGithub, FiHeart, FiStar } from 'react-icons/fi';
import { Modal } from '@/src/components/ui/modal';
import { MockiatoMockForm, MockiatoMocksList, MockiatoRequestHeaders } from '@/src/components/shared/mockiato-preview';
import {
  ProjectFooterMark,
  ProjectHero,
  heroPrimaryAction,
  heroSecondaryAction,
} from '@/src/components/shared/project-hero';
import { getProject } from '@/src/consts/projects';
import { dictionaries } from '@/src/i18n/dictionaries';
import type { Locale } from '@/src/i18n/locales';

const accent = '#2f8cf0';

const chromeStoreUrl =
  'https://chromewebstore.google.com/detail/mockiato-%E2%80%94-free-api-testi/ilbkkhmnmnehcicempfpekgcpneeekao';
const githubRepoUrl = 'https://github.com/avivasyuta/mockiato';

// In the same order as the gallery captions in the dictionary
const galleryImageSources = [
  '/mockiato/gallery/mocks-list.png',
  '/mockiato/gallery/mocks-form-general.png',
  '/mockiato/gallery/mock-form-response.png',
  '/mockiato/gallery/mocks-form-headers.png',
  '/mockiato/gallery/headers-list.png',
  '/mockiato/gallery/headers-form.png',
];

// The previews next to the features, in the same order as their texts in the dictionary
const featureFragments: ReactNode[] = [
  <MockiatoMockForm key="form" />,
  <MockiatoRequestHeaders key="headers" />,
  <MockiatoMocksList key="list" />,
];

type GalleryImage = { src: string; alt: string; title: string };

export function MockiatoPage({ locale }: { locale: Locale }) {
  const strings = dictionaries[locale].mockiato;
  const galleryImages: GalleryImage[] = galleryImageSources.map((src, index) => ({ src, ...strings.gallery[index] }));
  const features = strings.features.map((feature, index) => ({ ...feature, fragment: featureFragments[index] }));
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);

  return (
    <>
      <ProjectHero
        name="Mockiato"
        platform={strings.platform}
        accent={accent}
        logoPath="/mockiato/mockiato.svg"
        logoAlt={strings.logoAlt}
        tagline={strings.tagline}
        description={strings.description}
        facts={strings.facts}
        preview={getProject('Mockiato', locale).preview}
        actions={
          <>
            <a
              href={chromeStoreUrl}
              target="_blank"
              rel="noopener"
              className={heroPrimaryAction}
            >
              <FiExternalLink size={14} />
              {strings.install}
            </a>

            <a
              href={githubRepoUrl}
              target="_blank"
              rel="noopener"
              className={heroSecondaryAction}
            >
              <FiGithub size={14} />
              {strings.sourceCode}
            </a>
          </>
        }
      />

      <div
        className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-4 pt-8 pb-16 md:gap-32 md:px-8 md:pb-24"
        style={{ '--accent': accent } as CSSProperties}
      >
        <section className="flex flex-col gap-4">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{strings.whatYouCanDo}</h2>

          <div className="flex flex-col">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="grid grid-cols-1 items-center gap-8 border-t border-white/10 py-10 md:grid-cols-2 md:gap-16"
              >
                <div className="flex flex-col gap-3 max-w-md">
                  <h3 className="text-lg md:text-xl font-semibold text-foreground">{feature.title}</h3>

                  <p className="text-text-secondary leading-relaxed">{feature.description}</p>
                </div>

                <div
                  aria-hidden
                  className="flex justify-center md:justify-start"
                >
                  {feature.fragment}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{strings.galleryTitle}</h2>

            <p className="text-sm md:text-base text-text-secondary">{strings.galleryDescription}</p>
          </div>

          {/* The strip bleeds into the page padding, so the next screenshot peeks in from the edge */}
          <div className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-6 overflow-x-auto px-4 pt-2 pb-4 [scrollbar-color:rgba(255,255,255,0.15)_transparent] [scrollbar-width:thin] md:-mx-8 md:scroll-px-8 md:px-8">
            {galleryImages.map((image) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setSelectedImage(image)}
                aria-label={strings.openImage(image.title)}
                className="group flex w-[85%] shrink-0 snap-start cursor-pointer flex-col gap-3 rounded-xl text-left sm:w-[45%] lg:w-[38%] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2f8cf0]"
              >
                <Image
                  src={image.src}
                  width={1071}
                  height={694}
                  alt={image.alt}
                  className="w-full h-auto transition-transform duration-300 group-hover:-translate-y-1"
                />

                <span className="px-1 text-sm font-medium text-text-secondary transition-colors group-hover:text-foreground">
                  {image.title}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="accent-surface relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="relative flex flex-col items-start gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">{strings.enjoyingTitle}</h2>

              <p className="text-sm md:text-base text-text-secondary leading-relaxed text-pretty">
                {strings.enjoyingDescription}
              </p>
            </div>

            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
              <a
                href={`${chromeStoreUrl}/reviews`}
                target="_blank"
                rel="noopener"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/20 md:text-base"
              >
                <FiStar size={18} />
                {strings.rate}
              </a>

              <a
                href="https://github.com/sponsors/avivasyuta"
                target="_blank"
                rel="noopener"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full white-pill px-6 text-sm font-semibold text-black md:text-base"
              >
                <FiHeart
                  size={18}
                  className="transition-transform group-hover:scale-110"
                />
                {strings.sponsor}
              </a>
            </div>
          </div>
        </section>

        <Modal
          isOpen={Boolean(selectedImage)}
          onClose={() => setSelectedImage(null)}
          title={selectedImage?.title}
        >
          {selectedImage ? (
            <Image
              src={selectedImage.src}
              width={1071}
              height={694}
              alt={selectedImage.alt}
              className="w-full h-auto"
            />
          ) : null}
        </Modal>

        <ProjectFooterMark name="Mockiato" />
      </div>
    </>
  );
}
