// app/page.tsx
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import JourneySection from "@/components/JourneySection";
import SummarySection from "@/components/SummarySection";
import ContactSection from "@/components/ContactSection"; // Nhập Trang 5 mới

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />

      {/* Slide 2: Giới thiệu */}
      <IntroSection />

      {/* Slide 3: Hành trình học tập */}
      <JourneySection />

      {/* Slide 4: Tổng kết */}
      <SummarySection />

      {/* Slide 5: Liên hệ (Đã kết xuất Component hoàn chỉnh) */}
      <ContactSection />
    </main>
  );
}