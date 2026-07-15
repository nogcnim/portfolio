// components/SummarySection.tsx
export default function SummarySection() {
    const summaries = [
      {
        icon: "📖",
        title: "Kiến thức tích lũy",
        desc: "Mình đã được tiếp cận những kiến thức nền tảng về công nghệ số và trí tuệ nhân tạo, đồng thời hiểu rõ hơn cách AI được ứng dụng trong học tập, nghiên cứu và sáng tạo nội dung. Những bài thực hành giúp mình hình thành tư duy số và biết cách khai thác công nghệ một cách hiệu quả.",
      },
      {
        icon: "🛠️",
        title: "Kỹ năng phát triển",
        desc: "Thông qua các bài tập, mình rèn luyện được những kỹ năng thiết thực như tìm kiếm và đánh giá nguồn tài liệu học thuật, xây dựng prompt hiệu quả, sử dụng các công cụ AI để hỗ trợ học tập và sáng tạo nội dung số.",
      },
      {
        icon: "🌱",
        title: "Bài học rút ra",
        desc: "Điều mình nhận được không chỉ là kỹ năng sử dụng công cụ AI mà còn là ý thức về việc ứng dụng công nghệ một cách có trách nhiệm. Mình hiểu rằng AI là công cụ hỗ trợ, còn tư duy phản biện, sự sáng tạo và tính trung thực học thuật vẫn là những yếu tố cốt lõi trong quá trình học tập.",
      },
      {
        icon: "🚀",
        title: "Định hướng tương lai",
        desc: "Là sinh viên ngành Ngôn ngữ Trung và có niềm yêu thích với công nghệ, mình mong muốn được tiếp tục học hỏi và phát triển kỹ năng số, đồng thời kết hợp kiến thức chuyên ngành để tạo ra những sản phẩm sáng tạo và hữu ích. Mình tin rằng sự kết hợp giữa năng lực ngôn ngữ và công nghệ sẽ giúp mình thích nghi tốt hơn với kỷ nguyên số hiện nay.",
      },
    ];
  
    return (
      <section
        id="tong-ket"
        // Đã giảm padding-top (pt-20 thay vì py-32) để đẩy toàn bộ nội dung lên trên
        className="relative pt-16 pb-20 sm:pt-20 sm:pb-32 overflow-hidden"
        style={{
          background:
            "radial-gradient(58% 55% at 14% 8%, #dbe9fb 0%, rgba(219,233,251,0) 62%), " +
            "radial-gradient(46% 42% at 88% 12%, #e9f1fd 0%, rgba(233,241,253,0) 58%), " +
            "radial-gradient(60% 55% at 60% 92%, #eef4fc 0%, rgba(238,244,252,0) 60%), " +
            "linear-gradient(180deg, #e7f0fc 0%, #f2f7fd 45%, #ffffff 100%)",
        }}
      >
        {/* Ambient soft glow background decorative element */}
        <div
          className="pointer-events-none absolute -left-40 bottom-10 h-[500px] w-[500px] rounded-full bg-[#3b56ba]/5 blur-[100px]"
          aria-hidden="true"
        />
  
        <div className="mx-auto max-w-stage px-6 sm:px-10 lg:px-16">
          
          {/* 1. Tiêu đề chính trang & Lời kết */}
          {/* Giảm mb-16 xuống mb-12 để kéo các khối card bên dưới lên gần hơn */}
          <div className="text-center mb-10 lg:mb-12 flex flex-col items-center justify-center">
            <h2 className="animate-fadeInUp font-display text-5xl font-bold leading-normal text-gradient-brand sm:text-6xl lg:text-[72px] pt-4 pb-2">
              TỔNG KẾT
            </h2>
            <h3 className="animate-fadeInUp mt-2 font-body text-lg font-medium text-navy sm:text-xl lg:text-[22px] [animation-delay:100ms]">
              Nhìn lại hành trình và Định hướng
            </h3>
            {/* Giảm khoảng cách dưới gạch ngang từ mb-10 xuống mb-6 */}
            <div className="animate-fadeInUp mt-4 h-1.5 w-24 rounded-full bg-blue-accent/30 mb-6" />
  
            {/* Lời kết - Tăng độ rộng container lên max-w-[1000px] để chữ tràn ra hai bên thành 3 dòng */}
            <div className="animate-fadeInUp w-full max-w-[1000px] mx-auto px-4 sm:px-8 text-center [animation-delay:150ms] mb-4">
              <span className="block select-none font-display text-[70px] font-bold text-blue-accent/10 leading-none h-6" aria-hidden="true">
                “
              </span>
              <blockquote className="font-display text-2xl sm:text-[26px] lg:text-[28px] xl:text-[30px] italic leading-relaxed text-gradient-brand">
                Portfolio này không chỉ ghi lại những kết quả đạt được trong học phần mà còn
                đánh dấu bước khởi đầu trên hành trình khám phá công nghệ, nơi mình không ngừng
                học hỏi, sáng tạo và phát triển để sẵn sàng cho tương lai số.
              </blockquote>
              <cite className="block mt-5 font-mono text-base font-bold text-navy not-italic uppercase tracking-wider">
                — Lời kết —
              </cite>
            </div>
          </div>
  
          {/* 2. Khu vực nội dung: lưới 2 cột 2 hàng */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto animate-fadeInUp" style={{ animationDelay: "300ms" }}>
            {summaries.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-[24px] border border-blue-line/30 bg-white/45 p-6 sm:p-8 backdrop-blur-md shadow-sm transition-all duration-500 hover:bg-white/70 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(59,86,186,0.15)] text-left"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <span className="text-2xl shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  <h4 className="font-display text-xl sm:text-[22px] font-bold text-navy group-hover:text-blue-accent transition-colors">
                    {item.title}
                  </h4>
                </div>
                
                <p className="font-body text-[15px] sm:text-[16px] font-medium leading-relaxed text-black/80">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
  
        </div>
      </section>
    );
  }