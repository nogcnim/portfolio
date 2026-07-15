// components/ContactSection.tsx
export default function ContactSection() {
    return (
      <section
        id="lien-he"
        className="relative py-32 sm:py-48 overflow-hidden flex flex-col items-center justify-center text-center min-h-[75vh]"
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
          className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b56ba]/5 blur-[120px]"
          aria-hidden="true"
        />
  
        <div className="relative mx-auto max-w-3xl px-6 sm:px-10 lg:px-16 flex flex-col items-center w-full">
          
          {/* 1. Tiêu đề */}
          <h2 className="animate-fadeInUp font-display text-5xl font-bold leading-normal text-gradient-brand sm:text-6xl lg:text-[72px] pt-4 pb-2">
            LIÊN HỆ
          </h2>
          <div className="animate-fadeInUp mt-4 h-1.5 w-24 rounded-full bg-blue-accent/30 mb-10" />
  
          {/* 2. Lời chào */}
          <p className="animate-fadeInUp font-body text-lg sm:text-xl text-navy max-w-xl leading-relaxed mb-12 [animation-delay:150ms]">
            Cảm ơn bạn đã dành thời gian ghé thăm portfolio của mình. 
            Nếu bạn có bất kỳ câu hỏi nào hoặc muốn kết nối, trao đổi, hãy nhắn cho mình nhé!
          </p>
  
          {/* 3. Form liên hệ phong cách Kính mờ (Glassmorphism) */}
          <div className="animate-fadeInUp w-full max-w-2xl rounded-[32px] border border-blue-line/30 bg-white/40 p-8 sm:p-10 backdrop-blur-md shadow-sm transition-all duration-500 hover:shadow-[0_20px_40px_rgba(59,86,186,0.08)] [animation-delay:300ms]">
            
            <div className="mb-8 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-accent/20 bg-blue-accent/5 px-4 py-2 font-mono text-sm font-bold text-blue-accent tracking-wide">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-accent opacity-40"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-accent"></span>
                </span>
                Gửi thư đến: ngocduongg0607@gmail.com
              </span>
            </div>
  
            {/* Form tích hợp gửi thư trực tiếp */}
            {/* LƯU Ý: Bạn sẽ cần thay thế dòng action="..." bằng Link Formspree của bạn */}
            <form 
              action="https://formspree.io/f/xojgvdpg" 
              method="POST" 
              className="flex flex-col gap-5 text-left"
            >
              
  
              <div>
                <label htmlFor="message" className="sr-only">Nội dung tin nhắn</label>
                <textarea
                  name="message"
                  id="message"
                  required
                  rows={4}
                  placeholder="Nội dung tin nhắn..."
                  className="w-full resize-none rounded-2xl border border-blue-line/20 bg-white/60 px-5 py-4 font-body text-[15px] text-navy placeholder:text-navy/40 focus:border-blue-accent focus:outline-none focus:ring-1 focus:ring-blue-accent transition-all"
                />
              </div>
  
              <button
                type="submit"
                className="group relative inline-flex w-full items-center justify-center gap-3 rounded-[20px] border border-blue-line bg-[#1b2754] px-8 py-4 font-body text-[16px] font-medium text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-blue-accent hover:shadow-[0_8px_30px_rgba(59,86,186,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-accent"
              >
                Gửi tin nhắn ngay
                <svg className="h-5 w-5 transition-transform duration-300 ease-out group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </form>
          </div>
  
          {/* 4. Link Github ấn trực tiếp qua tên */}
          <div className="animate-fadeInUp mt-10 text-center [animation-delay:450ms]">
            <p className="font-body text-[16px] text-navy/80 flex items-center justify-center gap-2">
             Ghé thăm Github của mình:{" "}
              <a 
                href="https://github.com/nogcnim" 
                target="_blank" 
                rel="noopener noreferrer"
                className="font-mono font-bold text-blue-accent hover:text-navy underline underline-offset-4 transition-colors"
              >
                nogcnim
              </a>
            </p>
          </div>
  
        </div>
      </section>
    );
  }