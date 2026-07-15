// components/IntroSection.tsx
import Image from "next/image";
import { HERO_IMAGES } from "./hero-assets";

export default function IntroSection() {
  const tags = [
    "Ngôn ngữ Trung Quốc",
    "Công nghệ số",
    "Trí tuệ nhân tạo",
  ];

  const bullets = [
    "Giới thiệu về bản thân và mục tiêu học tập.",
    "Tổng hợp 6 bài thực hành của học phần.",
    "Các công cụ AI đã sử dụng trong quá trình thực hiện.",
    "Những kiến thức, kỹ năng và kinh nghiệm đạt được sau môn học.",
  ];

  return (
    <section
      id="gioi-thieu"
      className="relative py-20 sm:py-32 overflow-hidden"
      style={{
        background:
          "radial-gradient(58% 55% at 14% 8%, #dbe9fb 0%, rgba(219,233,251,0) 62%), " +
          "radial-gradient(46% 42% at 88% 12%, #e9f1fd 0%, rgba(233,241,253,0) 58%), " +
          "radial-gradient(60% 55% at 60% 92%, #eef4fc 0%, rgba(238,244,252,0) 60%), " +
          "linear-gradient(180deg, #e7f0fc 0%, #f2f7fd 45%, #ffffff 100%)",
      }}
    >
      {/* Ambient soft blue decorative wash */}
      <div
        className="pointer-events-none absolute -left-40 top-1/3 h-[500px] w-[500px] rounded-full bg-gradient-to-tr from-[#3b56ba]/10 to-transparent blur-[80px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-stage px-6 sm:px-10 lg:px-16">
        
       {/* 1. Tiêu đề (Header) */}
       <div className="text-center mb-10 lg:mb-12 flex flex-col items-center justify-center">
          <h2 className="animate-fadeInUp font-display text-5xl font-bold leading-[1.07] text-gradient-brand sm:text-6xl lg:text-[72px] pb-2 sm:pb-4">
            GIỚI THIỆU
          </h2>
          <div className="animate-fadeInUp mt-4 h-1.5 w-24 rounded-full bg-blue-accent/30" />
        </div>

        {/* 2. Khu vực nội dung (2 cột 50/50) */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-20 items-start">
          
          {/* Cột trái – Giới thiệu bản thân */}
          <div className="animate-fadeInUp flex flex-col" style={{ animationDelay: "150ms" }}>
            
            {/* Box Ảnh và Lời chào nằm ngang */}
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 lg:gap-7 mb-6">
              
              {/* Ảnh chân dung (Căn giữa hoàn hảo) */}
              <div className="relative h-40 w-40 shrink-0 overflow-hidden rounded-full border-4 border-white shadow-xl bg-gradient-to-b from-white to-[#e9f1fd]">
                <Image
                  src={HERO_IMAGES.portrait}
                  alt="Chân dung Dương Minh Ngọc"
                  fill
                  className="object-cover object-center scale-110"
                  sizes="160px"
                  priority
                />
              </div>

              {/* Lời chào nằm cạnh ảnh */}
              <div className="text-center sm:text-left mt-2 sm:mt-4">
                <h3 className="font-display text-3xl sm:text-[32px] font-bold text-navy mb-3">
                  Xin chào!
                </h3>
                <p className="font-body text-[16px] font-medium leading-relaxed text-black/80">
                  Mình là <span className="text-blue-accent font-semibold">Minh Ngọc</span>, sinh viên ngành Ngôn ngữ Trung Quốc tại Trường Đại học Ngoại ngữ – Đại học Quốc gia Hà Nội (ULIS).
                </p>
              </div>
            </div>

            {/* Đoạn văn giới thiệu chi tiết */}
            <div className="text-center sm:text-left">
              <p className="font-body text-[16px] font-medium leading-relaxed text-black/80 mb-6 lg:mb-8">
                Bên cạnh việc học ngoại ngữ, mình luôn mong muốn mở rộng kiến thức sang lĩnh vực công nghệ số và trí tuệ nhân tạo. Trong quá trình học tập, mình đặc biệt quan tâm đến cách ứng dụng AI để nâng cao hiệu quả học tập cũng như sáng tạo sản phẩm số.
                <br />
                <br />
                Học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo đã giúp mình tiếp cận những công cụ và phương pháp mới, tạo nền tảng để mình có thể tiếp tục phát triển kỹ năng trong tương lai.
              </p>

              {/* Thẻ (Tags) sở thích & lĩnh vực quan tâm */}
              <div className="flex flex-wrap gap-2.5 justify-center sm:justify-start">
                {tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="font-mono text-sm px-4 py-2 rounded-full border border-blue-line bg-white/60 backdrop-blur-sm text-navy shadow-sm transition-all hover:-translate-y-0.5 hover:bg-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Cột phải – Mục đích của Portfolio */}
          <div className="animate-fadeInUp flex flex-col h-full" style={{ animationDelay: "300ms" }}>
            <div className="h-full rounded-[32px] border border-blue-line/30 bg-white/40 p-8 sm:p-10 backdrop-blur-md shadow-sm flex flex-col justify-center transition-all hover:shadow-[0_20px_40px_rgba(59,86,186,0.08)]">
              <h3 className="font-display text-3xl font-bold text-navy mb-6">
                Mục đích của Portfolio
              </h3>
              
              <p className="font-body text-[16px] font-medium leading-relaxed text-black/80 mb-5">
                Portfolio này được xây dựng nhằm tổng hợp toàn bộ bài thực hành, sản phẩm và kiến thức mình đã tiếp thu trong học phần Nhập môn Công nghệ số và Ứng dụng Trí tuệ nhân tạo.
              </p>
              
              <p className="font-body text-[16px] font-medium leading-relaxed text-black/80 mb-8">
                Đây không chỉ là nơi lưu giữ kết quả học tập mà còn phản ánh quá trình khám phá, thực hành và ứng dụng các công cụ AI vào giải quyết những nhiệm vụ cụ thể. Mỗi bài thực hành đều đánh dấu một bước tiến trong hành trình học tập, giúp mình từng bước phát triển tư duy công nghệ và kỹ năng xây dựng sản phẩm số.
              </p>

              <h4 className="font-mono text-lg font-bold text-navy mb-4 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-blue-accent animate-pulse" />
                Portfolio bao gồm:
              </h4>

              {/* Danh sách đã được loại bỏ hoàn toàn dấu chấm tròn (bullet point) */}
              <ul className="space-y-3">
                {bullets.map((bullet, idx) => (
                  <li key={idx} className="block">
                    <span className="font-body text-[15px] font-medium text-black/80 leading-relaxed">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}