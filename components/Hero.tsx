import Image from "next/image";
import DecorativeLayer from "./DecorativeLayer";
import HeroCopy from "./HeroCopy";
import CTAButton from "./CTAButton";
import ScaledStage from "./ScaledStage";
import { HERO_IMAGES } from "./hero-assets";

export default function Hero() {
  return (
    <section
      id="top"
      aria-label="Giới thiệu Dương Minh Ngọc"
      className="relative bg-white"
    >
      {/* ---------- Desktop: pixel-perfect recreation of the Figma frame ---------- */}
      <div className="hidden lg:block">
        <ScaledStage>
          {/* ambient ombre backdrop behind the whole frame */}
          <div
            className="absolute inset-0 -z-10"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(58% 55% at 14% 8%, #dbe9fb 0%, rgba(219,233,251,0) 62%), " +
                "radial-gradient(46% 42% at 88% 12%, #e9f1fd 0%, rgba(233,241,253,0) 58%), " +
                "radial-gradient(60% 55% at 60% 92%, #eef4fc 0%, rgba(238,244,252,0) 60%), " +
                "linear-gradient(180deg, #e7f0fc 0%, #f2f7fd 45%, #ffffff 100%)",
            }}
          />

          {/* hero content area (matches Figma "hero" frame, offset -11,63 / 1464x961) */}
          <div className="absolute left-[-11px] top-[63px] h-[961px] w-[1464px] overflow-hidden">
            <DecorativeLayer />

            {/* globe / network illustration */}
            <div
              className="absolute left-[-259px] top-[-72px] h-[840px] w-[1260px]"
              aria-hidden="true"
            >
              <Image
                src={HERO_IMAGES.globeIllustration}
                alt=""
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* soft white glow bridging the headline and the globe */}
            <div
              className="pointer-events-none absolute left-[120px] top-[180px] h-[620px] w-[780px]"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse at center, rgba(255,255,255,1) 0%, rgba(255,255,255,0.92) 25%, rgba(255,255,255,0.65) 50%, rgba(255,255,255,0.28) 72%, rgba(255,255,255,0) 100%)",
                filter: "blur(55px)",
              }}
            />

            {/* portrait photo */}
            <div className="absolute left-[825px] top-[-162px] h-[1327px] w-[745px]">
              <Image
                src={HERO_IMAGES.portrait}
                alt="Chân dung Dương Minh Ngọc"
                fill
                className="animate-fadeIn object-cover [animation-delay:100ms]"
                priority
              />
            </div>

            {/* copy block */}
            <div className="absolute left-[111px] top-[245px] w-[822px]">
              <HeroCopy variant="desktop" />
              <div className="mt-14">
                <CTAButton href="#hanh-trinh">
                  Khám phá hành trình của mình
                </CTAButton>
              </div>
            </div>
          </div>
        </ScaledStage>
      </div>

      {/* ---------- Tablet / mobile: stacked layout, same hierarchy ---------- */}
      <div className="relative overflow-hidden px-6 pb-16 pt-10 sm:px-10 lg:hidden">
        {/* soft ambient glow, simplified for smaller screens */}
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[420px] -translate-x-1/2
                     rounded-full bg-gradient-to-br from-blue-accent/20 to-transparent blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-md">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-xs overflow-hidden rounded-[32px] shadow-xl sm:max-w-sm">
            <Image
              src={HERO_IMAGES.portrait}
              alt="Chân dung Dương Minh Ngọc"
              fill
              className="animate-fadeIn object-cover"
              priority
            />
          </div>

          <div className="mt-8">
            <HeroCopy variant="stacked" />
          </div>

          <div className="animate-fadeInUp mt-8 flex justify-center [animation-delay:450ms]">
            <CTAButton
              href="#hanh-trinh"
              className="w-full max-w-xs justify-center sm:w-auto"
            >
              Khám phá hành trình của mình
            </CTAButton>
          </div>
        </div>
      </div>
    </section>
  );
}
