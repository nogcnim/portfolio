// components/JourneySection.tsx
"use client";

import { useState, useEffect } from "react";

interface Lesson {
  id: number;
  title: string;
  app: string;
  target: string;
  process: string;
  product: string;
}

export default function JourneySection() {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);

  // Danh sách 6 bài học chuẩn 100% dữ liệu Blueprint
  const lessons: Lesson[] = [
    {
      id: 1,
      title: "Bài 1: Máy tính và các thiết bị ngoại vi",
      app: "Finder",
      target:
        "Rèn luyện kỹ năng quản lý tệp và thư mục trên máy tính, thành thạo các thao tác tạo mới, đổi tên, sao chép, di chuyển và xóa dữ liệu.",
      process:
        "Mình đã sử dụng Finder để làm quen và làm chủ quy trình quản lý dữ liệu trên hệ điều hành macOS thông qua việc thiết lập một cấu trúc thư mục khoa học. Từ các thao tác cơ bản như tạo mới, đổi tên (Rename) thư mục để phân loại dữ liệu, mình đã thực hiện thành thạo các kỹ thuật di chuyển và sao chép dữ liệu bằng lệnh sao chép (Copy), cắt (Cut - thông qua phím tắt Option + Command + V), và dán (Paste). Từ đó mình có thể tối ưu hóa không gian lưu trữ, sắp xếp tệp tin ngăn nắp và nâng cao đáng kể tốc độ xử lý công việc hàng ngày trên máy tính.",
      product:
        "https://drive.google.com/file/d/1gXi3be_8_Q-NCsMf1MPhNhZR66MDaqMC/preview", // Bạn có thể thay link thực tế vào đây sau
    },
    {
      id: 2,
      title: "Bài 2: Khai thác dữ liệu và thông tin",
      app: "Perplexity, Consensus",
      target:
        "Phát triển kỹ năng tìm kiếm, chọn lọc và đánh giá độ tin cậy của các nguồn thông tin học thuật thông qua việc nghiên cứu chủ đề phương pháp học chữ Hán.",
      process:
        "Quy trình nghiên cứu bắt đầu bằng việc tìm kiếm và thu thập chính xác 10 nguồn tài liệu chất lượng cao chuyên sâu về các phương pháp học chữ Hán. Việc tra cứu được tiến hành có hệ thống trên các cơ sở dữ liệu học thuật như Google Scholar, các tạp chí khoa học chuyên ngành ngôn ngữ, cũng như tận dụng các công cụ tìm kiếm tích hợp trí tuệ nhân tạo như Perplexity và Consensus để chắt lọc các bài báo học thuật uy tín. Sau khi thu thập, mỗi tài liệu sẽ phải trải qua quy trình thẩm định nghiêm ngặt dựa trên một hệ thống tiêu chí rõ ràng, bao gồm: độ tin cậy của chuyên gia/tác giả, uy tín của cơ quan xuất bản, tính cập nhật của năm công bố, tầm ảnh hưởng của nghiên cứu thông qua số lượt trích dẫn (citation count), và mức độ sát sao với trọng tâm chủ đề. Cuối cùng, thông tin từ các nguồn đã qua kiểm duyệt sẽ được tổng hợp, phân tích và trình bày danh mục tài liệu tham khảo tuân thủ tuyệt đối theo chuẩn trích dẫn Harvard nhằm đảm bảo tính khoa học và thống nhất",
      product:
        "https://drive.google.com/file/d/1Tlo4U3pB1MkAIK-c_bQVw4cRRzgmkTS_/preview",
    },
    {
      id: 3,
      title: "Bài 3: Tổng quan về trí tuệ nhân tạo",
      app: "ChatGPT",
      target:
        "Phát triển kỹ năng viết prompt nhằm sử dụng AI hiệu quả trong học tập, đồng thời hiểu cách tối ưu câu lệnh để nhận được kết quả chính xác và phù hợp.",
      process:
        "Để tối ưu hóa hiệu quả ứng dụng AI trong học tập, quy trình thực hành được triển khai qua ba giai đoạn chính. Đầu tiên là bước xây dựng hệ thống prompt đa cấp độ cho ba nhiệm vụ cụ thể: tóm tắt văn bản tiếng Anh, giải thích lý thuyết ZPD (Vùng phát triển gần của Vygotsky), và thiết kế đề ôn luyện HSK 4. Ở mỗi nhiệm vụ, prompt sẽ được phát triển theo ba phiên bản từ cơ bản (không kèm thông tin bổ trợ), cải tiến (yêu cầu định dạng đầu ra bằng các gạch đầu dòng rõ ràng), đến nâng cao (thiết lập ngữ cảnh đóng vai cho AI). Tiếp theo, toàn bộ các phiên bản này sẽ được thử nghiệm trực tiếp trên ChatGPT để tiến hành so sánh, phân tích và đánh giá chất lượng câu trả lời. Giai đoạn cuối cùng là tổng hợp thực tiễn, từ đó rút ra các nguyên tắc vàng và kinh nghiệm thực tế để viết prompt hiệu quả hơn cho các tác vụ học tập sau này.",
      product:
        "https://drive.google.com/file/d/1h0XP-uIOIkUL0CnTFe3dY-u5JUiR0DNn/preview",
    },
    {
      id: 4,
      title: "Bài 4: Giao tiếp và hợp tác trong môi trường số",
      app: "Bitrix24, Docs",
      target:
        "Rèn luyện kỹ năng giao tiếp, hợp tác và làm việc nhóm trên các nền tảng số; đồng thời sử dụng hiệu quả các công cụ trực tuyến để trao đổi thông tin và quản lý công việc.",
      process:
        "Để thực hiện đề tài “Ứng dụng AI trong việc học ngoại ngữ”, nhóm mình đã thiết lập một quy trình làm việc số đồng bộ và hiệu quả thông qua các nền tảng trực tuyến. Chúng mình sử dụng Microsoft Teams để họp bàn định kỳ và Bitrix24 để phân công, theo dõi tiến độ chi tiết của từng thành viên; đồng thời lưu trữ dữ liệu tập trung trên Google Drive và cùng đồng sáng tác, phản biện trực tiếp báo cáo trên Google Docs. Trải nghiệm thực tế này giúp mình hiểu rõ quy trình cộng tác số và nâng cao kỹ năng giao tiếp trực tuyến rõ rệt. Tuy vậy, nhóm vẫn gặp một số khó khăn như sắp xếp thời gian làm việc nhóm, theo dõi tiến độ công việc, hay khó khăn trong việc chỉnh sửa tài liệu cùng lúc và lưu trữ tài liệu số. Qua quá trình thực hành này, mình đã học được cách tư duy thích ứng và làm việc chủ động trong kỷ nguyên số.",
      product:
        "https://drive.google.com/file/d/1jL_agfFBY6z-qcvw0CHMAouJatddg02E/preview",
    },
    {
      id: 5,
      title: "Bài 5: Sáng tạo nội dung số",
      app: "Claude, Canva",
      target:
        "Sử dụng các công cụ AI tạo sinh để xây dựng infographic về chủ đề: “Điều gì xảy ra khi bạn ngủ?”, qua đó rèn luyện kỹ năng kết hợp AI vào quá trình sáng tạo nội dung số một cách hiệu quả và có trách nhiệm.",
      process:
        "Mình đã triển khai một quy trình phối hợp công nghệ số tối ưu từ khâu nội dung đến hình ảnh. Đầu tiên, mình sử dụng Claude để lên ý tưởng và cấu trúc nội dung khoa học về các giai đoạn giấc ngủ (NREM, REM) cùng cơ chế phục hồi sinh lý. Tiếp theo, mình chuyển sang ChatGPT để tạo các hình ảnh minh họa, liên tục tinh chỉnh câu lệnh để thu được các biểu tượng đồng bộ về phong cách và màu sắc. Cuối cùng, mình sử dụng Canva AI để phối hợp bố cục, lựa chọn tông màu xanh thư giãn và hoàn thiện thiết kế. Quá trình liên tục thử nghiệm prompt và tinh chỉnh sản phẩm này giúp mình tạo ra một sản phẩm trực quan, cân đối về mặt thị giác, đảm bảo truyền tải thông tin chính xác và dễ tiếp cận nhất đến người xem.",
      product:
        "https://drive.google.com/file/d/1t-OrKs_T6dcaxJBavJTeB4dckRt3kUAm/preview",
    },
    {
      id: 6,
      title: "Bài 6: An toàn và liêm chính học thuật",
      app: "Gemini",
      target:
        "Nâng cao nhận thức về việc sử dụng AI có trách nhiệm trong học tập thông qua nghiên cứu chính sách của HCMUSSH.",
      process:
        "Mình đã tìm hiểu về chính sách sử dụng AI của Trường Đại học Khoa học Xã hội và Nhân văn (HCMUSSH), từ đó phân tích các vấn đề đạo đức then chốt như tính minh bạch, rủi ro đạo văn và trách nhiệm giải trình. Trên cơ sở đó, xây dựng bộ nguyên tắc sử dụng AI có trách nhiệm nhằm định hình các quy chuẩn khai thác công nghệ an toàn trong học tập. Cùng với đó, mình sử dụng Canva AI để trực quan hóa toàn bộ nội dung này thành một infographic sinh động, trực quan và dễ tiếp cận hơn với cộng đồng.",
      product:
        "https://drive.google.com/file/d/1x9-XcUA-2ghNV-t8lcdTqNAMTZyaAN0B/preview",
    },
  ];

  // Ngăn cuộn trang phía sau khi mở Popup
  useEffect(() => {
    if (activeLesson) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeLesson]);

  return (
    <section
      id="hanh-trinh"
      className="relative py-20 sm:py-32 overflow-hidden"
      style={{
        background:
          "radial-gradient(58% 55% at 14% 8%, #dbe9fb 0%, rgba(219,233,251,0) 62%), " +
          "radial-gradient(46% 42% at 88% 12%, #e9f1fd 0%, rgba(233,241,253,0) 58%), " +
          "radial-gradient(60% 55% at 60% 92%, #eef4fc 0%, rgba(238,244,252,0) 60%), " +
          "linear-gradient(180deg, #e7f0fc 0%, #f2f7fd 45%, #ffffff 100%)",
      }}
    >
      {/* Ambient decorative glow washes */}
      <div
        className="pointer-events-none absolute -right-32 top-1/4 h-[500px] w-[500px] rounded-full bg-[#3b56ba]/5 blur-[90px]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-stage px-6 sm:px-10 lg:px-16">
        {/* 1. Tiêu đề chính trang - Căn giữa, cực thoáng */}
        <div className="text-center mb-16 lg:mb-24 flex flex-col items-center justify-center">
          {/* Thêm pb-2 sm:pb-4 để không bị cắt dấu nặng */}
          <h2 className="animate-fadeInUp font-display text-5xl font-bold leading-[1.07] text-gradient-brand sm:text-6xl lg:text-[72px] pb-2 sm:pb-4">
            HÀNH TRÌNH HỌC TẬP
          </h2>
          <h3 className="animate-fadeInUp mt-4 font-body text-lg font-medium text-navy sm:text-xl lg:text-[22px] [animation-delay:100ms]">
            Tổng hợp các bài học học phần
          </h3>
          <div className="animate-fadeInUp mt-4 h-1.5 w-24 rounded-full bg-blue-accent/30" />
        </div>

        {/* 2. Lưới Grid 2x3 hiển thị các ô tĩnh */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {lessons.map((lesson, idx) => (
            <div
              key={lesson.id}
              className="animate-fadeInUp group relative flex flex-col justify-between h-[240px] rounded-[24px] border border-blue-line/30 bg-white/40 p-7 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/80 hover:shadow-[0_12px_30px_rgba(59,86,186,0.15)]"
              style={{ animationDelay: `${150 + idx * 50}ms` }}
            >
              {/* Tên bài (Căn giữa theo chiều dọc thông qua flex-grow) */}
              <div className="flex items-center justify-center flex-grow text-center">
                <h4 className="font-display text-[22px] font-bold text-navy leading-snug group-hover:text-blue-accent transition-colors">
                  {lesson.title}
                </h4>
              </div>

              {/* Khu vực chân thẻ: Ứng dụng (Dưới trái) | [Chi tiết] (Dưới phải) */}
              <div className="flex items-end justify-between border-t border-navy/10 pt-4">
                {/* Tên ứng dụng */}
                <span className="font-mono text-[14px] font-semibold text-blue-accent">
                  {lesson.app}
                </span>

                {/* Nút bấm xem chi tiết mở Modal */}
                <button
                  type="button"
                  onClick={() => setActiveLesson(lesson)}
                  className="font-mono text-[14px] font-bold text-navy hover:text-blue-accent transition-colors flex items-center gap-1 focus:outline-none"
                >
                  [ Chi tiết ]
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Logic cửa sổ hiện lên (Pop-up Window/Modal) */}
      {activeLesson && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/20 backdrop-blur-md animate-fadeIn">
          {/* Màn đen mờ đóng khi nhấp ngoài */}
          <div
            className="absolute inset-0"
            onClick={() => setActiveLesson(null)}
          />

          {/* Hộp thoại Pop-up */}
          <div className="relative w-full max-w-2xl rounded-[32px] border border-blue-line/40 bg-white p-6 sm:p-10 shadow-[0_25px_60px_-15px_rgba(27,39,84,0.3)] animate-fadeInUp focus:outline-none max-h-[85vh] overflow-y-auto">
            {/* Nút đóng góc phải */}
            <button
              onClick={() => setActiveLesson(null)}
              className="absolute right-6 top-6 h-8 w-8 rounded-full border border-navy/10 flex items-center justify-center text-navy hover:bg-navy/5 transition-colors focus:outline-none"
              aria-label="Đóng cửa sổ"
            >
              ✕
            </button>

            {/* Tiêu đề Pop-up */}
            <span className="font-mono text-sm font-bold text-blue-accent uppercase tracking-wider block mb-2">
              Công cụ: {activeLesson.app}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-navy leading-tight mb-6 pr-8">
              {activeLesson.title}
            </h3>

            {/* Nội dung chi tiết */}
            <div className="space-y-6 text-left">
              {/* Mục tiêu */}
              <div className="rounded-2xl bg-[#e9f1fd]/50 p-5 border border-blue-accent/10">
                <h5 className="font-mono text-base font-bold text-navy flex items-center gap-2 mb-2">
                  <span>🎯</span> Mục tiêu
                </h5>
                <p className="font-body text-[15px] font-medium text-black/80 leading-relaxed">
                  {activeLesson.target}
                </p>
              </div>

              {/* Quá trình thực hiện */}
              <div>
                <h5 className="font-mono text-base font-bold text-navy flex items-center gap-2 mb-2">
                  <span>⚙️</span> Quá trình thực hiện
                </h5>
                <p className="font-body text-[15px] font-medium text-black/80 leading-relaxed">
                  {activeLesson.process}
                </p>
              </div>

              {/* Sản phẩm thực tế - Nhúng Iframe */}
              {activeLesson.product && (
                <div className="mt-6 pt-5 border-t border-navy/10 flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-base font-bold text-navy flex items-center gap-2">
                      <span>📦</span> Sản phẩm:
                    </span>
                    <a
                      href={activeLesson.product.replace(
                        "/preview",
                        "/view?usp=sharing"
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm font-bold text-blue-accent hover:underline flex items-center gap-1"
                    >
                      Mở trong tab mới
                      <svg
                        className="h-3 w-3"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                        />
                      </svg>
                    </a>
                  </div>

                  {/* Khung Iframe hiển thị file báo cáo */}
                  <div className="relative w-full h-[450px] rounded-xl overflow-hidden border border-blue-line/30 shadow-inner bg-slate-50">
                    <iframe
                      src={activeLesson.product}
                      className="absolute top-0 left-0 w-full h-full"
                      allow="autoplay"
                      loading="lazy"
                      title={`Sản phẩm bài tập - ${activeLesson.title}`}
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
