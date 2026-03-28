"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FeatureCardNine from '@/components/sections/feature/FeatureCardNine';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardTen from '@/components/sections/metrics/MetricCardTen';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ProductCardThree from '@/components/sections/product/ProductCardThree';
import { Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="bounce-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="large"
        background="aurora"
        cardStyle="soft-shadow"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Dashboard",
          id: "hero",
        },
        {
          name: "Assets",
          id: "product",
        },
        {
          name: "Status",
          id: "metric",
        },
        {
          name: "Secure Access",
          id: "contact",
        },
      ]}
      brandName="INTEL-OPS"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "animated-grid",
      }}
      title="GLOBAL INTELLIGENCE ASSET TRACKING"
      description="Secure, real-time situational awareness for authorized field units. Authorized personnel only."
      kpis={[
        {
          value: "12,402",
          label: "Active Assets",
        },
        {
          value: "99.9%",
          label: "Uptime Coverage",
        },
        {
          value: "0.02ms",
          label: "Latency Rate",
        },
      ]}
      enableKpiAnimation={true}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/a-high-tech-dark-mode-command-center-int-1774739866364-ce1c4e2e.png?_wi=1"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="metric" data-section="metric">
      <MetricCardTen
      animationType="slide-up"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          title: "Satellite Link",
          subtitle: "Status: Stable",
          category: "Network",
          value: "LINKED",
        },
        {
          id: "m2",
          title: "Drone Fleet",
          subtitle: "Status: Active",
          category: "Assets",
          value: "84/84",
        },
        {
          id: "m3",
          title: "Encrypted Tunnels",
          subtitle: "Status: Secure",
          category: "Security",
          value: "2048-bit",
        },
        {
          id: "m4",
          title: "Field Stations",
          subtitle: "Status: Online",
          category: "Logistics",
          value: "127",
        },
        {
          id: "m5",
          title: "Data Integrity",
          subtitle: "Status: Verified",
          category: "System",
          value: "100%",
        },
      ]}
      title="OPERATIONAL STATUS"
      description="Key performance indicators for global field operations."
    />
  </div>

  <div id="feature" data-section="feature">
      <FeatureCardNine
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: 1,
          title: "Real-time Geofencing",
          description: "Instant notification of perimeter breaches.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/aerial-view-of-a-covert-surveillance-dro-1774739866874-f3727458.png?_wi=1",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/advanced-cryptographic-satellite-communi-1774739865212-45cf9859.png?_wi=1",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/a-high-tech-dark-mode-command-center-int-1774739866364-ce1c4e2e.png?_wi=2",
          imageAlt: "A high-tech, dark mode command center interface for a government intelligence agency. Glowing red da",
        },
        {
          id: 2,
          title: "Thermal Signature Detection",
          description: "Identify heat signatures across terrain.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/secure-encrypted-digital-terminal-screen-1774739866056-d208d90d.png?_wi=1",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/aerial-view-of-a-covert-surveillance-dro-1774739866874-f3727458.png?_wi=2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/aerial-view-of-a-covert-surveillance-dro-1774739866874-f3727458.png?_wi=3",
          imageAlt: "Aerial view of a covert surveillance drone tracking vehicle movement on a city map. High precision, ",
        },
        {
          id: 3,
          title: "Encrypted Satellite Comms",
          description: "Secure line of communication worldwide.",
          phoneOne: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/advanced-cryptographic-satellite-communi-1774739865212-45cf9859.png?_wi=2",
          },
          phoneTwo: {
            imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/secure-encrypted-digital-terminal-screen-1774739866056-d208d90d.png?_wi=2",
          },
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/advanced-cryptographic-satellite-communi-1774739865212-45cf9859.png?_wi=3",
          imageAlt: "Advanced cryptographic satellite communication array station.",
        },
      ]}
      showStepNumbers={true}
      title="TACTICAL FIELD DEPLOYMENT"
      description="Deploy units with surgical precision using advanced GIS tracking technologies."
    />
  </div>

  <div id="product" data-section="product">
      <ProductCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Standard Comms Unit",
          price: "Level 1",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/aerial-view-of-a-covert-surveillance-dro-1774739866874-f3727458.png?_wi=4",
        },
        {
          id: "p2",
          name: "Enhanced Tactical Drone",
          price: "Level 3",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/advanced-cryptographic-satellite-communi-1774739865212-45cf9859.png?_wi=4",
        },
        {
          id: "p3",
          name: "Encrypted Storage Drive",
          price: "Level 2",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/secure-encrypted-digital-terminal-screen-1774739866056-d208d90d.png?_wi=3",
        },
        {
          id: "p4",
          name: "Thermal Optic Array",
          price: "Level 3",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/aerial-view-of-a-covert-surveillance-dro-1774739866874-f3727458.png?_wi=5",
        },
        {
          id: "p5",
          name: "Mobile Signal Jammer",
          price: "Level 2",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Bav8MOYfPwwBIT2gNfAJCxngW3/advanced-cryptographic-satellite-communi-1774739865212-45cf9859.png?_wi=5",
        },
      ]}
      title="FIELD ASSETS INVENTORY"
      description="Monitor and request gear for next deployment."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={true}
      faqs={[
        {
          id: "f1",
          title: "How to report data breach?",
          content: "Contact dispatch immediately.",
        },
        {
          id: "f2",
          title: "Standard encryption protocol?",
          content: "AES-256 is the minimum requirement.",
        },
        {
          id: "f3",
          title: "Accessing drone feeds?",
          content: "Requires level 3 clearance.",
        },
        {
          id: "f4",
          title: "Field unit check-in frequency?",
          content: "Mandatory every 0600 hours.",
        },
        {
          id: "f5",
          title: "Hardware decommissioning?",
          content: "Secure shredding per directive 99-B.",
        },
      ]}
      ctaTitle="Request Access"
      ctaDescription="Get authorization for higher clearance levels."
      ctaIcon={Shield}
      title="SECURITY PROTOCOL FAQ"
      ctaButton={{
        text: "Submit Request",
        href: "#",
      }}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Ops",
          items: [
            {
              label: "Deployment",
              href: "#",
            },
            {
              label: "Tracking",
              href: "#",
            },
          ],
        },
        {
          title: "Security",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Auth Log",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© INTEL-OPS 2024"
      bottomRightText="AUTHORIZED PERSONNEL ONLY"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
