import GrowthPathway from "@/components/benefit";
import DemoBookingCTA from "@/components/demo-booking-cta";
import DiscountOfferSection from "@/components/discout";
import CoursesSection from "@/components/events-preview";
import CurriculumSection from "@/components/stat-co";
import TestimonialsSection from "@/components/testimonials-section";
import Curriculum from "@/components/ui/CarriclulamBanner";
import  MasteryPath  from "@/components/ui/mastery";
import CourseExtras from "@/components/ui/methodo";
import SkillOutcomesSection from "@/components/ui/skills";
import TeachingMethodologySection from "@/components/ui/teaching";
export default function CarriculamPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-14">
      <Curriculum />
      <CurriculumSection/>
      <CoursesSection />
      <DiscountOfferSection/>
      
      
      <GrowthPathway/>
      <MasteryPath/>
      <CourseExtras/>
      <DemoBookingCTA />
    </div>
  );
}
