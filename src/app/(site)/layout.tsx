import React from "react";
import { getSiteSettings } from "@/lib/repository";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsappButton } from "@/components/ui/WhatsappButton";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

export const dynamic = "force-dynamic";

export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();

  return (
    <SmoothScrollProvider>
      <div className="flex min-h-screen flex-col bg-ivory text-charcoal">
        <SiteHeader brandName={settings.brand_name} />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter settings={settings} />
        <WhatsappButton whatsappNumber={settings.whatsapp_number} variant="floating" />
      </div>
    </SmoothScrollProvider>
  );
}
