import React from 'react';

const ProductsPage = ({ setPage }) => (
  <div className="products-page" style={styles.productsPageWrapper}>
    <style>{`
      @keyframes floatUp {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
      }

      @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
      }

      @keyframes shimmer {
        0% { background-position: -1000px 0; }
        100% { background-position: 1000px 0; }
      }

      @keyframes borderFlow {
        0% { background-position: 0% 50%; }
        100% { background-position: 200% 50%; }
      }

      @keyframes pulse {
        0%, 100% { opacity: 1; }
        50% { opacity: 0.8; }
      }

      /* Base Card Styles */
      .product-showcase-card, .iot-card, .corporate-card-watermark {
        animation: fadeIn 0.6s ease-out forwards;
        opacity: 0;
      }

      .products-page {
        --product-ink: var(--t360-ink);
        --product-muted: var(--t360-muted);
        font-family: 'DM Sans', system-ui, sans-serif;
        background: linear-gradient(135deg, var(--t360-deep), #123557 58%, #104858) !important;
      }

      .products-page h1,
      .products-page h2,
      .products-page h3 {
        font-family: 'Space Grotesk', 'DM Sans', sans-serif;
      }

      /* Staggered animations */
      .product-showcase-card:nth-child(1) { animation-delay: 0.1s; }
      .product-showcase-card:nth-child(2) { animation-delay: 0.2s; }
      .product-showcase-card:nth-child(3) { animation-delay: 0.3s; }
      .product-showcase-card:nth-child(4) { animation-delay: 0.4s; }
      .product-showcase-card:nth-child(5) { animation-delay: 0.5s; }
      .product-showcase-card:nth-child(6) { animation-delay: 0.6s; }
      .product-showcase-card:nth-child(7) { animation-delay: 0.7s; }
      .product-showcase-card:nth-child(8) { animation-delay: 0.8s; }
      .product-showcase-card:nth-child(9) { animation-delay: 0.9s; }
      .product-showcase-card:nth-child(10) { animation-delay: 1.0s; }
      .product-showcase-card:nth-child(11) { animation-delay: 1.1s; }

      .iot-card:nth-child(1) { animation-delay: 0.1s; }
      .iot-card:nth-child(2) { animation-delay: 0.2s; }
      .iot-card:nth-child(3) { animation-delay: 0.3s; }

      /* Card Hover Effects */
      .product-showcase-card {
        background: rgba(255, 255, 255, 0.97);
        border-radius: 22px;
        padding: 26px;
        width: 100%;
        margin-bottom: 0;
        border: 1px solid rgba(183, 205, 225, 0.58);
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        min-height: 290px;
      }

      .product-showcase-card:hover {
        transform: translateY(-5px);
        box-shadow: 0 20px 40px rgba(20, 38, 62, 0.15);
        border-color: rgba(48, 119, 197, 0.35);
      }

      .product-showcase-card::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 4px;
        background: linear-gradient(90deg, var(--t360-blue), var(--t360-indigo), var(--t360-aqua));
        background-size: 200% 100%;
        transform: scaleX(0);
        transform-origin: left;
        transition: transform 0.3s ease;
      }

      .product-showcase-card:hover::before {
        transform: scaleX(1);
        animation: borderFlow 2s linear infinite;
      }

      /* IoT Card Styles */
      .iot-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 18px;
      }

      .iot-card {
        background: rgba(255, 255, 255, 0.97);
        border-radius: 22px;
        padding: 26px;
        margin-bottom: 0;
        border: 1px solid rgba(183, 205, 225, 0.58);
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.06);
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        display: flex;
        flex-direction: column;
      }

      .iot-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 12px 30px rgba(20, 38, 62, 0.12);
        border-color: rgba(48, 119, 197, 0.4);
      }

      /* Corporate Card */
      .corporate-card-watermark {
        background: rgba(255, 255, 255, 0.98);
        border-radius: 24px;
        padding: 32px;
        box-shadow: 0 8px 32px rgba(20, 38, 62, 0.1);
        border: 1px solid rgba(183, 205, 225, 0.58);
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        column-gap: 28px;
      }

      .corporate-card-watermark:hover {
        transform: translateY(-5px);
        box-shadow: 0 25px 60px rgba(20, 38, 62, 0.18);
        border-color: rgba(48, 119, 197, 0.35);
      }

      .corporate-card-watermark > div:last-child {
        grid-column: 1 / -1;
      }

      /* Watermark - kept as is */
      .product-showcase-card::after,
      .iot-card::after,
      .corporate-card-watermark::after {
        content: '';
        position: absolute;
        top: 50%;
        left: 50%;
        width: 160px;
        height: 160px;
        background-image: url('/Thiran360Ai.png');
        background-size: contain;
        background-repeat: no-repeat;
        background-position: center;
        transform: translate(-50%, -50%);
        opacity: 0.04;
        pointer-events: none;
        z-index: 0;
        transition: opacity 0.3s ease;
      }

      .product-showcase-card:hover::after,
      .iot-card:hover::after,
      .corporate-card-watermark:hover::after {
        opacity: 0.08;
      }

      /* Deploy Button */
      .t360 .deploy-btn {
        background: linear-gradient(120deg, var(--t360-blue), var(--t360-indigo));
        color: #ffffff;
        border: none;
        padding: 12px 28px;
        border-radius: 10px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s ease;
        display: inline-flex;
        align-items: center;
        gap: 8px;
        text-decoration: none;
        font-size: 0.95rem;
        animation: floatUp 3s ease-in-out infinite;
      }

      .t360 .deploy-btn:hover {
        transform: translateY(-2px);
        box-shadow: 0 10px 25px rgba(48, 119, 197, 0.32);
        background: linear-gradient(120deg, var(--t360-blue-deep), #3b38c5);
      }

      /* Section Divider */
      .section-divider {
        height: 2px;
        background: linear-gradient(90deg,
          transparent,
          rgba(48, 119, 197, 0.25),
          rgba(34, 183, 165, 0.65),
          rgba(48, 119, 197, 0.25),
          transparent);
        margin: 20px auto;
        border-radius: 50px;
        max-width: 600px;
      }

      /* Feature Tags */
      .feature-tag {
        display: inline-block;
        background: rgba(48, 119, 197, 0.08);
        color: #3077c5;
        padding: 6px 14px;
        border-radius: 8px;
        font-size: 0.85rem;
        font-weight: 500;
        margin-right: 8px;
        margin-bottom: 8px;
        border: 1px solid rgba(48, 119, 197, 0.18);
        transition: all 0.2s ease;
      }

      .feature-tag:hover {
        background: rgba(48, 119, 197, 0.15);
        transform: translateY(-2px);
      }

      .product-showcase-card > .deploy-btn {
        align-self: flex-start;
        margin-top: auto;
      }

      .section-divider {
        max-width: 1200px;
        margin: 0 auto 40px;
      }

      /* Section Badge */
      .section-badge {
        display: inline-block;
        background: rgba(255, 255, 255, 0.15);
        backdrop-filter: blur(10px);
        color: #d7e8f8;
        padding: 10px 24px;
        border-radius: 12px;
        font-size: 0.95rem;
        font-weight: 600;
        margin-bottom: 16px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        transition: all 0.3s ease;
      }

      .section-badge:hover {
        background: rgba(255, 255, 255, 0.25);
        transform: translateY(-2px);
      }

      /* Platform Badge */
      .platform-badge {
        background: linear-gradient(120deg, var(--t360-blue), var(--t360-indigo));
        color: #ffffff;
        padding: 6px 14px;
        border-radius: 8px;
        font-size: 0.75rem;
        font-weight: 600;
        white-space: nowrap;
        transition: all 0.3s ease;
      }

      .platform-badge:hover {
        transform: scale(1.05);
        box-shadow: 0 6px 16px rgba(48, 119, 197, 0.3);
      }

      /* Ensure content stays above watermark */
      .product-showcase-card > *,
      .iot-card > *,
      .corporate-card-watermark > * {
        position: relative;
        z-index: 1;
      }

      @media (max-width: 900px) {
        .iot-grid {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .corporate-card-watermark {
          column-gap: 20px;
        }
      }

      @media (max-width: 600px) {
        .iot-grid {
          grid-template-columns: 1fr;
          gap: 12px;
        }

        .product-showcase-card,
        .iot-card,
        .corporate-card-watermark {
          padding: 20px;
          border-radius: 18px;
        }

        .corporate-card-watermark {
          grid-template-columns: 1fr;
        }

        .corporate-card-watermark > div:last-child {
          grid-column: auto;
        }

        .product-showcase-card {
          min-height: 0;
        }

        .product-showcase-card > .deploy-btn {
          align-self: stretch;
          justify-content: center;
        }

        .section-divider {
            margin: 0 auto 28px;
        }

        .platform-badge {
          white-space: normal;
          text-align: center;
        }

        .section-badge {
          padding: 8px 16px;
          font-size: 0.85rem;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .product-showcase-card,
        .iot-card,
        .corporate-card-watermark,
        .deploy-btn {
          animation: none;
          opacity: 1;
          transition: none;
        }
      }

      .products-page .products-hero {
        border-bottom-color: rgba(183, 213, 243, 0.2) !important;
      }
      .products-page .products-main-title,
      .products-page .products-section-title {
        color: var(--t360-paper) !important;
      }
      .products-page .products-gradient-text {
        background: linear-gradient(100deg, #83b8f1, #43d0b8) !important;
        -webkit-text-fill-color: transparent !important;
      }
      .products-page .products-subtitle,
      .products-page .products-section-description {
        color: #c1d0e0 !important;
      }
      .products-page .product-showcase-card,
      .products-page .iot-card,
      .products-page .corporate-card-watermark {
        border-color: rgba(183, 205, 225, 0.58);
        box-shadow: 0 12px 32px rgba(5, 17, 32, 0.15);
      }
      .products-page .product-card-title { color: var(--t360-ink) !important; }
      .products-page .product-description,
      .products-page .corporate-description { color: var(--t360-muted) !important; }
      .products-page .feature-tag {
        color: var(--t360-blue);
        background: rgba(48, 119, 197, 0.08);
        border-color: rgba(48, 119, 197, 0.18);
      }
      .products-page .deploy-btn {
        color: #fff !important;
        border-radius: 12px;
        box-shadow: 0 10px 24px rgba(48, 119, 197, 0.2);
      }
      .products-page .deploy-btn:hover {
        box-shadow: 0 14px 30px rgba(48, 119, 197, 0.32);
      }
      .products-page .deploy-btn:active {
        transform: translateY(1px) scale(0.98);
        background: linear-gradient(120deg, var(--t360-indigo), var(--t360-aqua));
        box-shadow: 0 6px 16px rgba(48, 119, 197, 0.24);
      }
      .products-page .feature-tag:active {
        color: #fff;
        background: var(--t360-blue);
        border-color: var(--t360-blue);
      }
      .products-page .section-badge {
        color: #d7e8f8;
        border-color: rgba(183, 213, 243, 0.22);
        background: rgba(48, 119, 197, 0.12);
      }
      .products-page .platform-badge { color: #fff !important; }
      .products-page .section-divider {
        background: linear-gradient(90deg, transparent, rgba(48,119,197,.4), rgba(34,183,165,.65), rgba(48,119,197,.4), transparent);
      }

      @media (max-width: 600px) {
        .products-page .products-hero { margin-bottom: 38px; padding-bottom: 30px; }
        .products-page .product-showcase-card,
        .products-page .iot-card,
        .products-page .corporate-card-watermark { border-radius: 18px; }
      }
    `}</style>

    {/* Hero Section */}
    <div className="products-hero" style={styles.productsHero}>
      <h1 className="products-main-title" style={styles.productsMainTitle}>
        Our Product <span className="products-gradient-text" style={styles.gradientText}>Ecosystem</span>
      </h1>
      <p className="products-subtitle" style={styles.productsSubtitle}>
        Cutting-edge solutions designed to transform businesses and empower users
      </p>
    </div>

    {/* IOT Section */}
    <section style={styles.productSection}>
      <div className="products-section-header" style={styles.sectionHeader}>
        <span className="section-badge">🔌 IoT Solutions</span>
        <h2 className="products-section-title" style={styles.sectionTitle}>Smart Monitoring & Automation</h2>
        <p className="products-section-description" style={styles.sectionDescription}>
          Enterprise-grade IoT solutions for home and industrial automation
        </p>
      </div>

      <div className="iot-grid">
        <div className="iot-card">
          <h3 className="product-card-title" style={styles.productCardTitle}>🏠 Home and Industry Automation</h3>
          <p className="product-description" style={styles.productDescription}>
            Comprehensive automation platform enabling seamless control of lighting systems, 
            real-time EB usage monitoring, and intelligent door lock management.
          </p>
          <div style={{marginTop: '16px'}}>
            <span className="feature-tag">Energy Monitoring</span>
            <span className="feature-tag">Smart Lighting</span>
            <span className="feature-tag">Access Control</span>
          </div>
        </div>

        <div className="iot-card">
          <h3 className="product-card-title" style={styles.productCardTitle}>📊 Smart Monitoring System</h3>
          <p className="product-description" style={styles.productDescription}>
            Integrated platform combining real-time energy consumption analytics with secure 
            biometric door access and predictive maintenance alerts.
          </p>
          <div style={{marginTop: '16px'}}>
            <span className="feature-tag">Real-time Analytics</span>
            <span className="feature-tag">Predictive Alerts</span>
            <span className="feature-tag">Remote Control</span>
          </div>
        </div>

        <div className="iot-card">
          <h3 className="product-card-title" style={styles.productCardTitle}>📍 GPS Tracking & Automation</h3>
          <p className="product-description" style={styles.productDescription}>
            Location-intelligent automation system with geofencing capabilities, asset tracking, 
            and automated trigger actions based on proximity.
          </p>
          <div style={{marginTop: '16px'}}>
            <span className="feature-tag">Geofencing</span>
            <span className="feature-tag">Fleet Management</span>
            <span className="feature-tag">Auto-triggers</span>
          </div>
        </div>
      </div>
    </section>

    <div className="section-divider"></div>

    {/* Corporate Section */}
    <section style={styles.corporateSection}>
      <div className="products-section-header" style={styles.sectionHeader}>
        <span className="section-badge">🏢 Enterprise</span>
        <h2 className="products-section-title" style={styles.sectionTitle}>Corporate & Business Automation</h2>
      </div>
      <div style={styles.corporateCard} className="corporate-card-watermark">
        <p className="corporate-description" style={styles.corporateDescription}>
          Our enterprise automation platform revolutionizes organizational workflows by 
          centralizing critical business functions including advanced HR management, 
          financial modules, and customer-facing features.
        </p>
        <p className="corporate-description" style={styles.corporateDescription}>
          Features include automated invoicing, CRM integration, booking platforms, 
          and comprehensive analytics dashboards for enhanced operational efficiency.
        </p>
        <div style={{marginTop: '24px'}}>
          <span className="feature-tag">HR Automation</span>
          <span className="feature-tag">Financial Tools</span>
          <span className="feature-tag">CRM Integration</span>
          <span className="feature-tag">Booking Systems</span>
          <span className="feature-tag">Analytics Dashboard</span>
        </div>
      </div>
    </section>

    <div className="section-divider"></div>

    {/* Web Applications Section */}
    <section style={styles.productSection}>
      <div className="products-section-header" style={styles.sectionHeader}>
        <span className="section-badge">🌐 Web Applications</span>
        <h2 className="products-section-title" style={styles.sectionTitle}>Cloud-Based Web Solutions</h2>
        <p className="products-section-description" style={styles.sectionDescription}>
          Scalable, responsive web applications built with modern frameworks
        </p>
      </div>

      <div style={styles.productsGrid}>
        {[
          {
            name: "Capture360",
            description: "Advanced construction site monitoring platform with AI-powered progress tracking and real-time camera feeds.",
            tags: ["AI Analytics", "Real-time Monitoring", "3D Mapping"],
            // link: "https://capture360.demo.com"
          },
          {
            name: "Ecom360",
            description: "Next-generation e-commerce platform with intelligent product recommendations and dynamic pricing algorithms.",
            tags: ["AI Recommendations", "Multi-vendor", "Analytics"],
            link: "https://ecom.thiran360ai.com/"
          },
         {
  name: "Shine Laptops",
  description: "End-to-end laptop sales and service solutions including repairs, upgrades, diagnostics, and enterprise support for all major brands.",
  tags: ["Laptop Sales", "Repairs", "Upgrades", "Technical Support"],
  link: "https://www.shinesalessupport.com/"
},

          {
            name: "Kovais Beauty",
            description: "All-in-one salon and spa management platform with online booking and customer profiles.",
            tags: ["Booking System", "Inventory", "Loyalty Programs"],
            link: "https://www.kovaisbeauty.com/"
          },
          {
            name: "Spoken Hindi Academy",
            description: "Interactive language learning platform with live classes ",
            tags: ["Live Classes",  "Certifications"],
            link: "https://www.raanuvaveeranspokenhindiacademy.com/"
          },
          {
            name: "Coding Boss",
            description: "Coding education platform with interactive IDE and automated code review.",
            tags: ["Interactive IDE", "Code Review", "Competitions"],
            link: "https://codingboss.in/"
          },
         {
  name: "MSR Automation",
  description: "Smart automation solutions specializing in solar panel installations and advanced CCTV surveillance systems for residential, commercial, and industrial needs.",
  tags: ["Solar Panels", "CCTV Systems", "Surveillance", "Automation"],
  link: "https://www.msrautomation.com/"
},

          {
            name: "Thiran POS Billing",
            description: "Cloud-based point of sale system with inventory management and multi-payment options.",
            tags: ["Offline Mode", "Inventory", "Multi-location"],
            link: "https://pos.thiran360ai.com/"
          }
        ].map((product, i) => (
          <div key={i} className="product-showcase-card">
            <h3 className="product-card-title" style={styles.productCardTitle}>{product.name}</h3>
            <p className="product-description" style={styles.productDescription}>{product.description}</p>
            <div style={{marginTop: '16px', marginBottom: '20px'}}>
              {product.tags.map((tag, idx) => (
                <span key={idx} className="feature-tag">{tag}</span>
              ))}
            </div>
            <a href={product.link} target="_blank" rel="noopener noreferrer" className="deploy-btn">
              🚀 View Live Demo
            </a>
          </div>
        ))}
      </div>
    </section>

    <div className="section-divider"></div>

    {/* Mobile Applications Section */}
    <section style={styles.productSection}>
      <div className="products-section-header" style={styles.sectionHeader}>
        <span className="section-badge">📱 Mobile Applications</span>
        <h2 className="products-section-title" style={styles.sectionTitle}>Native Mobile Solutions</h2>
        <p className="products-section-description" style={styles.sectionDescription}>
          Cross-platform mobile apps for iOS and Android with native performance
        </p>
      </div>

      <div style={styles.productsGrid}>
        {[
         {
  name: "Ecom360 Mobile",
  description: "All-in-one e-commerce mobile app enabling users to browse products, place orders, manage deliveries, and track orders in real time.",
  tags: ["Product Ordering", "Delivery Management", "Order Tracking", "Mobile Commerce"],
  platforms: "iOS & Android"
},

          {
            name: "Kovais Beauty App",
            description: "Mobile salon management app enabling appointment booking and service customization.",
            tags: ["Appointment Booking", "Loyalty Points", "In-app Payments"],
            platforms: "iOS & Android"
          },
          {
            name: "Thiran Mail",
            description: "Secure enterprise email client with end-to-end encryption and smart inbox organization.",
            tags: ["E2E Encryption", "Smart Inbox", "Multi-account"],
            platforms: "iOS & Android"
          },
          {
            name: "Kaykar Logistics",
            description: "Delivery tracking app with real-time GPS location and proof of delivery capture.",
            tags: ["GPS Tracking", "POD Capture", "Route Optimization"],
            platforms: "iOS & Android"
          },
          {
            name: "Thiran POS Mobile",
            description: "Mobile point-of-sale solution supporting multiple payment methods and offline billing.",
            tags: ["Offline Billing", "Barcode Scanner", "Cloud Sync"],
            platforms: "iOS & Android"
          },
          {
            name: "Thiran Attendance",
            description: "Smart attendance management app with facial recognition and geofencing.",
            tags: ["Facial Recognition", "Geofencing", "Shift Management"],
            platforms: "iOS & Android"
          }
        ].map((product, i) => (
          <div key={i} className="product-showcase-card">
            <div className="mobile-product-heading" style={{display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '12px'}}>
              <h3 className="product-card-title" style={{...styles.productCardTitle, flex: '1 1 150px', marginBottom: 0}}>{product.name}</h3>
              <span className="platform-badge" style={styles.platformBadge}>
                {product.platforms}
              </span>
            </div>
            <p className="product-description" style={styles.productDescription}>{product.description}</p>
            <div style={{marginTop: '16px'}}>
              {product.tags.map((tag, idx) => (
                <span key={idx} className="feature-tag">{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  </div>
);

const styles = {
  productsPageWrapper: {
    background: 'linear-gradient(135deg, #0c1a2e 0%, #123557 100%)',
    minHeight: '100vh',
    padding: '108px clamp(18px, 4vw, 48px) 64px',
    position: 'relative',
  },

  productsHero: {
    textAlign: 'left',
    maxWidth: '1200px',
    margin: '0 auto 56px',
    padding: '24px 0 42px',
    borderBottom: '1px solid rgba(211, 221, 218, 0.18)',
    animation: 'fadeIn 1s ease-out',
  },

  productsMainTitle: {
    fontSize: 'clamp(2.7rem, 6vw, 4.5rem)',
    fontWeight: '800',
    color: '#f6f9fc',
    marginBottom: '16px',
    lineHeight: '1.08',
    letterSpacing: '-0.04em',
  },

  gradientText: {
    background: 'linear-gradient(100deg, #83b8f1, #43d0b8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text',
  },

  productsSubtitle: {
    fontSize: '1.2rem',
    color: '#c1d0e0',
    maxWidth: '640px',
    margin: '0',
    lineHeight: '1.6',
  },

  productSection: {
    maxWidth: '1200px',
    margin: '0 auto 40px',
  },

  sectionHeader: {
    textAlign: 'left',
    marginBottom: '24px',
    animation: 'fadeIn 0.8s ease-out',
  },

  sectionTitle: {
    fontSize: 'clamp(2rem, 4vw, 2.5rem)',
    fontWeight: '700',
    color: '#f6f9fc',
    marginBottom: '10px',
  },

  sectionDescription: {
    fontSize: '1.1rem',
    color: '#b9c9d9',
    maxWidth: '640px',
    margin: '0',
  },

  productsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
    gap: '20px',
  },

  productCardTitle: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#14263e',
    marginBottom: '12px',
  },

  productDescription: {
    fontSize: '1rem',
    lineHeight: '1.6',
    color: '#5d7187',
  },

  corporateSection: {
    maxWidth: '1200px',
    margin: '0 auto 40px',
  },

  corporateCard: {
    background: 'rgba(255, 255, 255, 0.98)',
    borderRadius: '24px',
    padding: '36px',
    boxShadow: '0 8px 32px rgba(20, 38, 62, 0.1)',
  },

  corporateDescription: {
    fontSize: '1.1rem',
    lineHeight: '1.7',
    color: '#5d7187',
    marginBottom: '20px',
  },

  platformBadge: {
    padding: '6px 14px',
    borderRadius: '8px',
    fontSize: '0.75rem',
    fontWeight: '600',
    whiteSpace: 'nowrap',
  },
};

export default ProductsPage;