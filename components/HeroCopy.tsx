export default function HeroCopy({
  variant,
}: {
  variant: "desktop" | "stacked";
}) {
  const isDesktop = variant === "desktop";

  return (
    <div className={isDesktop ? "" : "text-center"}>
      <h1
        className={
          isDesktop
            ? "animate-fadeInUp font-display text-[100px] font-bold leading-[1.07] text-gradient-brand"
            : "animate-fadeInUp font-display text-5xl font-bold leading-[1.07] text-gradient-brand sm:text-6xl"
        }
      >
        <span className="block">DƯƠNG</span>
        <span className="block">MINH NGỌC</span>
      </h1>

      <h2
        className={
          isDesktop
            ? "animate-fadeInUp mt-6 max-w-[822px] font-body text-[30px] font-medium leading-tight text-navy [animation-delay:150ms]"
            : "animate-fadeInUp mx-auto mt-5 max-w-md font-body text-xl font-medium leading-tight text-navy [animation-delay:150ms]"
        }
      >
        NHẬP MÔN CÔNG NGHỆ SỐ
        <br />
        VÀ ỨNG DỤNG TRÍ TUỆ NHÂN TẠO
      </h2>

      <p
        className={
          isDesktop
            ? "animate-fadeInUp mt-9 font-body text-[28px] font-medium text-blue-accent [animation-delay:250ms]"
            : "animate-fadeInUp mt-6 font-body text-xl font-medium text-blue-accent [animation-delay:250ms]"
        }
      >
        Portfolio học phần
      </p>

      <p
        className={
          isDesktop
            ? "animate-fadeInUp mt-3 max-w-[562px] font-body text-[25px] font-medium leading-snug text-black [animation-delay:350ms]"
            : "animate-fadeInUp mx-auto mt-3 max-w-md font-body text-base font-medium leading-snug text-black [animation-delay:350ms]"
        }
      >
        Đánh dấu hành trình học tập và phát triển tư duy số thông qua những trải
        nghiệm, dự án và ứng dụng thực tiễn
      </p>
    </div>
  );
}
