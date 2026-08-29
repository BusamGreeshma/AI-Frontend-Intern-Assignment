import { WebsiteTemplate } from '../types/template';

export const INITIAL_NORTHSTAR_TEMPLATE: WebsiteTemplate = {
  id: 'tmpl_northstar_studio_v1',
  name: 'Northstar Studio Landing Page',
  version: 1,
  rootElementIds: ['nav-bar', 'hero-section', 'features-section', 'testimonial-section', 'cta-banner', 'footer-section'],
  elements: {
    // ----------------------------------------------------
    // NAVIGATION BAR
    // ----------------------------------------------------
    'nav-bar': {
      id: 'nav-bar',
      name: 'Header Navigation',
      type: 'nav',
      children: ['nav-logo', 'nav-link-services', 'nav-link-about', 'nav-link-work', 'nav-cta'],
      base: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        padding: '16px 32px',
        alignment: 'left'
      },
      overrides: {
        mobile: {
          padding: '12px 16px'
        }
      },
      version: 1
    },
    'nav-logo': {
      id: 'nav-logo',
      name: 'Logo Text',
      type: 'heading',
      parentId: 'nav-bar',
      base: {
        text: 'NORTHSTAR',
        fontSize: 18,
        fontWeight: 700,
        color: '#0F172A',
        alignment: 'left'
      },
      overrides: {},
      version: 1
    },
    'nav-link-services': {
      id: 'nav-link-services',
      name: 'Services Nav Link',
      type: 'paragraph',
      parentId: 'nav-bar',
      base: {
        text: 'Services',
        fontSize: 14,
        fontWeight: 500,
        color: '#64748B',
        linkUrl: '#services'
      },
      overrides: {},
      version: 1
    },
    'nav-link-about': {
      id: 'nav-link-about',
      name: 'About Nav Link',
      type: 'paragraph',
      parentId: 'nav-bar',
      base: {
        text: 'About',
        fontSize: 14,
        fontWeight: 500,
        color: '#64748B',
        linkUrl: '#about'
      },
      overrides: {},
      version: 1
    },
    'nav-link-work': {
      id: 'nav-link-work',
      name: 'Work Nav Link',
      type: 'paragraph',
      parentId: 'nav-bar',
      base: {
        text: 'Selected Work',
        fontSize: 14,
        fontWeight: 500,
        color: '#64748B',
        linkUrl: '#work'
      },
      overrides: {},
      version: 1
    },
    'nav-cta': {
      id: 'nav-cta',
      name: 'Nav Book Call Button',
      type: 'button',
      parentId: 'nav-bar',
      base: {
        text: 'Get Started',
        fontSize: 14,
        fontWeight: 600,
        color: '#FFFFFF',
        backgroundColor: '#0F172A',
        borderRadius: 8,
        padding: '8px 16px'
      },
      overrides: {
        mobile: {
          padding: '6px 12px',
          fontSize: 12
        }
      },
      version: 1
    },

    // ----------------------------------------------------
    // HERO SECTION
    // ----------------------------------------------------
    'hero-section': {
      id: 'hero-section',
      name: 'Hero Section',
      type: 'container',
      children: ['hero-badge', 'hero-heading', 'hero-paragraph', 'hero-cta-primary', 'hero-cta-secondary'],
      base: {
        backgroundColor: '#FAFAFA',
        padding: '80px 48px',
        alignment: 'center'
      },
      overrides: {
        tablet: {
          padding: '60px 32px'
        },
        mobile: {
          padding: '40px 20px'
        }
      },
      version: 1
    },
    'hero-badge': {
      id: 'hero-badge',
      name: 'Hero Badge',
      type: 'badge',
      parentId: 'hero-section',
      base: {
        text: '✨ Premium Web & Brand Studio',
        fontSize: 13,
        fontWeight: 600,
        color: '#2563EB',
        backgroundColor: '#EFF6FF',
        borderColor: '#BFDBFE',
        borderWidth: 1,
        borderRadius: 9999,
        padding: '6px 16px',
        alignment: 'center'
      },
      overrides: {
        mobile: {
          fontSize: 12,
          padding: '4px 12px'
        }
      },
      version: 1
    },
    'hero-heading': {
      id: 'hero-heading',
      name: 'Hero Heading',
      type: 'heading',
      parentId: 'hero-section',
      base: {
        text: 'We craft high-converting websites for ambitious brands.',
        fontSize: 48,
        fontWeight: 700,
        lineHeight: 1.15,
        color: '#0F172A',
        alignment: 'center',
        margin: '24px 0 16px 0'
      },
      overrides: {
        tablet: {
          fontSize: 38
        },
        mobile: {
          fontSize: 28,
          lineHeight: 1.25,
          margin: '16px 0 12px 0'
        }
      },
      version: 1
    },
    'hero-paragraph': {
      id: 'hero-paragraph',
      name: 'Hero Subtitle',
      type: 'paragraph',
      parentId: 'hero-section',
      base: {
        text: 'Northstar Studio combines intuitive UI design, seamless responsiveness, and modern engineering to elevate your small business presence.',
        fontSize: 18,
        lineHeight: 1.6,
        color: '#64748B',
        alignment: 'center',
        margin: '0 0 32px 0'
      },
      overrides: {
        tablet: {
          fontSize: 16
        },
        mobile: {
          fontSize: 14,
          margin: '0 0 24px 0'
        }
      },
      version: 1
    },
    'hero-cta-primary': {
      id: 'hero-cta-primary',
      name: 'Primary CTA Button',
      type: 'button',
      parentId: 'hero-section',
      base: {
        text: 'Book Strategy Call',
        fontSize: 16,
        fontWeight: 600,
        color: '#FFFFFF',
        backgroundColor: '#2563EB',
        borderRadius: 10,
        padding: '14px 28px',
        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)'
      },
      overrides: {
        mobile: {
          fontSize: 14,
          padding: '12px 20px',
          width: '100%'
        }
      },
      version: 1
    },
    'hero-cta-secondary': {
      id: 'hero-cta-secondary',
      name: 'Secondary CTA Button',
      type: 'button',
      parentId: 'hero-section',
      base: {
        text: 'View Portfolio',
        fontSize: 16,
        fontWeight: 600,
        color: '#0F172A',
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        borderRadius: 10,
        padding: '14px 28px'
      },
      overrides: {
        mobile: {
          fontSize: 14,
          padding: '12px 20px',
          width: '100%'
        }
      },
      version: 1
    },

    // ----------------------------------------------------
    // FEATURES SECTION & CARDS
    // ----------------------------------------------------
    'features-section': {
      id: 'features-section',
      name: 'Features Grid Section',
      type: 'container',
      children: ['features-title', 'features-subtitle', 'card-design', 'card-responsive', 'card-speed'],
      base: {
        backgroundColor: '#FFFFFF',
        padding: '80px 48px',
        alignment: 'center'
      },
      overrides: {
        mobile: {
          padding: '48px 20px'
        }
      },
      version: 1
    },
    'features-title': {
      id: 'features-title',
      name: 'Services Section Title',
      type: 'heading',
      parentId: 'features-section',
      base: {
        text: 'Designed for Growth & Performance',
        fontSize: 32,
        fontWeight: 700,
        color: '#0F172A',
        alignment: 'center',
        margin: '0 0 12px 0'
      },
      overrides: {
        mobile: {
          fontSize: 24
        }
      },
      version: 1
    },
    'features-subtitle': {
      id: 'features-subtitle',
      name: 'Services Section Subtitle',
      type: 'paragraph',
      parentId: 'features-section',
      base: {
        text: 'Everything your business needs to establish credibility and capture customers.',
        fontSize: 16,
        color: '#64748B',
        alignment: 'center',
        margin: '0 0 48px 0'
      },
      overrides: {
        mobile: {
          margin: '0 0 32px 0',
          fontSize: 14
        }
      },
      version: 1
    },
    'card-design': {
      id: 'card-design',
      name: 'Bespoke UI Design Card',
      type: 'card',
      parentId: 'features-section',
      base: {
        text: 'Custom UI/UX Design\nPixel-perfect, conversion-focused landing pages tailored specifically to your brand identity.',
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        borderRadius: 12,
        padding: '28px',
        alignment: 'left'
      },
      overrides: {},
      version: 1
    },
    'card-responsive': {
      id: 'card-responsive',
      name: 'Adaptive Responsive Card',
      type: 'card',
      parentId: 'features-section',
      base: {
        text: 'Mobile-First Perfection\nGuaranteed flawless presentation across smartphones, tablets, laptops, and ultra-wide displays.',
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        borderRadius: 12,
        padding: '28px',
        alignment: 'left'
      },
      overrides: {},
      version: 1
    },
    'card-speed': {
      id: 'card-speed',
      name: 'High Performance Card',
      type: 'card',
      parentId: 'features-section',
      base: {
        text: 'Lightning Performance\nBlazing fast load speeds, SEO optimization, and clean semantic code for top search rankings.',
        backgroundColor: '#F8FAFC',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        borderRadius: 12,
        padding: '28px',
        alignment: 'left'
      },
      overrides: {},
      version: 1
    },

    // ----------------------------------------------------
    // TESTIMONIAL SECTION
    // ----------------------------------------------------
    'testimonial-section': {
      id: 'testimonial-section',
      name: 'Testimonial Section',
      type: 'container',
      children: ['testimonial-quote', 'testimonial-author', 'testimonial-role'],
      base: {
        backgroundColor: '#FAFAFA',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        borderRadius: 16,
        padding: '60px 40px',
        margin: '40px 48px',
        alignment: 'center'
      },
      overrides: {
        mobile: {
          padding: '40px 20px',
          margin: '24px 16px'
        }
      },
      version: 1
    },
    'testimonial-quote': {
      id: 'testimonial-quote',
      name: 'Testimonial Quote',
      type: 'paragraph',
      parentId: 'testimonial-section',
      base: {
        text: '"Northstar Studio delivered our new site in 2 weeks. Our customer conversions increased by 42% in the first month alone!"',
        fontSize: 20,
        fontWeight: 500,
        lineHeight: 1.5,
        color: '#0F172A',
        alignment: 'center',
        margin: '0 0 20px 0'
      },
      overrides: {
        mobile: {
          fontSize: 16
        }
      },
      version: 1
    },
    'testimonial-author': {
      id: 'testimonial-author',
      name: 'Testimonial Author Name',
      type: 'heading',
      parentId: 'testimonial-section',
      base: {
        text: 'Elena Rostova',
        fontSize: 16,
        fontWeight: 700,
        color: '#0F172A',
        alignment: 'center'
      },
      overrides: {},
      version: 1
    },
    'testimonial-role': {
      id: 'testimonial-role',
      name: 'Testimonial Author Role',
      type: 'paragraph',
      parentId: 'testimonial-section',
      base: {
        text: 'Founder & CEO, Apex Analytics',
        fontSize: 14,
        color: '#64748B',
        alignment: 'center'
      },
      overrides: {},
      version: 1
    },

    // ----------------------------------------------------
    // ABOUT & CTA BANNER
    // ----------------------------------------------------
    'cta-banner': {
      id: 'cta-banner',
      name: 'Bottom CTA Banner',
      type: 'container',
      children: ['cta-heading', 'cta-paragraph', 'cta-button'],
      base: {
        backgroundColor: '#0F172A',
        borderRadius: 20,
        padding: '64px 48px',
        margin: '0 48px 60px 48px',
        alignment: 'center'
      },
      overrides: {
        mobile: {
          padding: '40px 20px',
          margin: '0 16px 40px 16px'
        }
      },
      version: 1
    },
    'cta-heading': {
      id: 'cta-heading',
      name: 'Banner Heading',
      type: 'heading',
      parentId: 'cta-banner',
      base: {
        text: 'Ready to transform your digital presence?',
        fontSize: 32,
        fontWeight: 700,
        color: '#FFFFFF',
        alignment: 'center',
        margin: '0 0 12px 0'
      },
      overrides: {
        mobile: {
          fontSize: 22
        }
      },
      version: 1
    },
    'cta-paragraph': {
      id: 'cta-paragraph',
      name: 'Banner Subtitle',
      type: 'paragraph',
      parentId: 'cta-banner',
      base: {
        text: 'Schedule a free consultation and receive a custom strategy proposal for your business.',
        fontSize: 16,
        color: '#94A3B8',
        alignment: 'center',
        margin: '0 0 28px 0'
      },
      overrides: {
        mobile: {
          fontSize: 14
        }
      },
      version: 1
    },
    'cta-button': {
      id: 'cta-button',
      name: 'Banner CTA Button',
      type: 'button',
      parentId: 'cta-banner',
      base: {
        text: 'Start Your Project Today',
        fontSize: 16,
        fontWeight: 600,
        color: '#0F172A',
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        padding: '14px 32px'
      },
      overrides: {
        mobile: {
          fontSize: 14,
          padding: '12px 24px'
        }
      },
      version: 1
    },

    // ----------------------------------------------------
    // FOOTER
    // ----------------------------------------------------
    'footer-section': {
      id: 'footer-section',
      name: 'Footer Section',
      type: 'footer',
      children: ['footer-logo', 'footer-copy'],
      base: {
        backgroundColor: '#FFFFFF',
        borderColor: '#E2E8F0',
        borderWidth: 1,
        padding: '32px 48px',
        alignment: 'center'
      },
      overrides: {
        mobile: {
          padding: '24px 20px'
        }
      },
      version: 1
    },
    'footer-logo': {
      id: 'footer-logo',
      name: 'Footer Logo',
      type: 'heading',
      parentId: 'footer-section',
      base: {
        text: 'NORTHSTAR STUDIO',
        fontSize: 14,
        fontWeight: 700,
        color: '#0F172A',
        alignment: 'center'
      },
      overrides: {},
      version: 1
    },
    'footer-copy': {
      id: 'footer-copy',
      name: 'Footer Copyright',
      type: 'paragraph',
      parentId: 'footer-section',
      base: {
        text: '© 2026 Northstar Studio LLC. All rights reserved. Built with Scoped AI Template Editor.',
        fontSize: 13,
        color: '#94A3B8',
        alignment: 'center',
        margin: '8px 0 0 0'
      },
      overrides: {},
      version: 1
    }
  }
};
