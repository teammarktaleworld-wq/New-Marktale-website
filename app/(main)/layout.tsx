import MotionProvider from '@/components/ui/MotionProvider';
import IntroLoader from '@/components/ui/IntroLoader';
import PageTransition from '@/components/ui/PageTransition';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import BehavioralPopups from '@/components/BehavioralPopups';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import ChristmasSnowfall from '@/components/christmas/ChristmasSnowfall';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      {/* `site` scopes the brand palette to the public pages; the admin stays outside it. */}
      <div className="site">
        <IntroLoader />
        <PageTransition />
        <Navbar />
        <main className="pt-[calc(var(--nav-h)+var(--bar-h))]">{children}</main>
        <Footer />
        <WhatsAppFloat />
        <BehavioralPopups />
        <ChristmasSnowfall />
      </div>
    </MotionProvider>
  );
}
