import { Navbar } from '@/components/Navbar';
import { HeroSection } from '@/components/HeroSection';
import { AboutAndServicesSection } from '@/components/AboutAndServicesSection';
import { WhyTemiAndProcessSection } from '@/components/WhyTemiAndProcessSection';
import { GeographyAndIndustriesSection } from '@/components/GeographyAndIndustriesSection';
import { ProjectsShowcase } from '@/components/ProjectsShowcase';
import { TestimonialsCardStackSection } from '@/components/TestimonialsCardStackSection';
import { FaqAndFinalContactSection } from '@/components/FaqAndFinalContactSection';

export default function HomePage() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#070709] text-white relative">
      <Navbar />

      <main>
        {/* بخش اول: Hero Section با غرفه ۳۶۰ درجه اکووات */}
        <HeroSection />

        {/* بخش دوم: معرفی تمی اکسپو + بخش سوم: خدمات غرفه‌سازی (۳ باکس تخصصی) */}
        <AboutAndServicesSection />

        {/* بخش چهارم: چرا تمی اکسپو؟ (بنتو گرید) + بخش پنجم: مراحل همکاری */}
        <WhyTemiAndProcessSection />

        {/* بخش ششم: نقشه دقیق SVG ایران + بخش هفتم: کره زمین سه‌بعدی در حال گردش + بخش هشتم: صنایع تحت پوشش */}
        <GeographyAndIndustriesSection />

        {/* بخش نهم: نمونه پروژه‌های غرفه‌سازی */}
        <ProjectsShowcase />

        {/* رضایت‌نامه‌های رسمی مشتریان به صورت Card Stack خودکار شیشه‌ای */}
        <TestimonialsCardStackSection />

        {/* بخش دهم: سؤالات متداول + بخش یازدهم: تماس و دعوت به اقدام نهایی */}
        <FaqAndFinalContactSection />
      </main>
    </div>
  );
}
