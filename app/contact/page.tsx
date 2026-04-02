import DemoBookingCTA from "@/components/demo-booking-cta";
import FaqSection from "@/components/stats-section";
import ContactBanner from "@/components/ui/ContactBanner";
import ContactSection from "@/components/ui/ContactSection";

/**
 * CONTACT PAGE
 * 
 * Note: FaqSection is wrapped in a div with id="faq-section" 
 * to allow the ContactSection's "review our FAQs" link to 
 * scroll down smoothly to the correct position.
 */

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-14">
      {/* 1. Top Hero Banner */}
      <ContactBanner />

      {/* 2. Main Inquiry Form (contains the scroll-to-FAQ link) */}
      <ContactSection />

      {/* 3. FAQ / Stats Section with ID for Anchor Scrolling */}
      <div id="faq-section">
        <FaqSection />
      </div>

      {/* 4. Final Call to Action */}
      <DemoBookingCTA />
    </div>
  );
}