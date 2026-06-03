import {
  ContactFooter,
  ContactSection,
  FloatingWhatsappButton,
  Header,
  type Page,
} from '../shared/site';

export default function ContactPage({ onNavigate }: { onNavigate: (page: Page) => void }) {
  return (
    <main className="min-h-screen overflow-x-hidden bg-ink text-white">
      <Header onNavigate={onNavigate} compact />
      <ContactSection />
      <ContactFooter onNavigate={onNavigate} />
      <FloatingWhatsappButton />
    </main>
  );
}
