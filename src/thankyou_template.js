export const getThankyouTemplate = (config) => {
  const { branding, hero, theme, tracking } = config;

  const gtmId = tracking?.thankyouGtmId || tracking?.gtmId || '';
  const conversionLabel = tracking?.conversionLabel || '';

  const gtmHeadSnippet = gtmId ? `
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','${gtmId}');</script>
  <!-- End Google Tag Manager -->` : '';

  const gtmBodySnippet = gtmId ? `
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->` : '';

  const conversionSnippet = conversionLabel ? `
  <!-- Conversion Event -->
  <script>
    if (typeof gtag !== 'undefined') {
      gtag('event', 'conversion', { 'send_to': '${gtmId}/${conversionLabel}' });
    }
  </script>` : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Thank You – ${hero.title}</title>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css" rel="stylesheet" />
  <link href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css" rel="stylesheet" />
  <link rel="stylesheet" href="css/style.css">
  ${gtmHeadSnippet}
  <style>
    :root {
      --primary-color: ${theme.primaryColor};
      --secondary-color: ${theme.secondaryColor};
    }
    .pnb { color: ${theme.primaryColor} !important; }

    /* Thank you hero fills full viewport */
    .thankyou-hero {
      min-height: 80vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, ${theme.primaryColor}15 0%, ${theme.secondaryColor}15 100%);
      padding: 80px 20px 40px;
    }

    .thankyou-card {
      background: #fff;
      border-radius: 16px;
      padding: 48px 40px;
      text-align: center;
      max-width: 560px;
      width: 100%;
      box-shadow: 0 20px 60px rgba(0,0,0,0.1);
      border-top: 5px solid ${theme.primaryColor};
    }

    .thankyou-icon {
      width: 90px;
      height: 90px;
      border-radius: 50%;
      background: ${theme.primaryColor}18;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 0 auto 24px;
    }

    .thankyou-icon svg {
      width: 48px;
      height: 48px;
      color: ${theme.primaryColor};
      fill: none;
      stroke: ${theme.primaryColor};
      stroke-width: 2.5;
      stroke-linecap: round;
      stroke-linejoin: round;
    }

    .thankyou-card h2 {
      font-size: 2rem;
      font-weight: 800;
      color: ${theme.primaryColor};
      margin-bottom: 12px;
    }

    .thankyou-card p {
      font-size: 1.05rem;
      color: #555;
      line-height: 1.7;
      margin-bottom: 28px;
    }

    .back-home-btn {
      display: inline-block;
      padding: 12px 32px;
      background-color: ${theme.primaryColor};
      color: #fff;
      border-radius: 8px;
      font-weight: 600;
      font-size: 0.95rem;
      text-decoration: none;
      transition: opacity 0.2s;
    }
    .back-home-btn:hover { opacity: 0.88; color: #fff; }

    /* Footer */
    .footer {
      background-color: ${theme.primaryColor} !important;
    }
  </style>
</head>
<body>
  ${gtmBodySnippet}

  <!-- Header (same as main page) -->
  <header class="header" id="header">
    <div class="header-absolute py-1">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6 col-6">
            <img alt="Brand Logo" style="width:150px;height:80px;object-fit:contain;" class="img-fluid" src="${branding.logo}" />
          </div>
          <div class="col-lg-6 col-6 d-flex flex-column align-items-end text-end">
            <span class="text-muted small">${branding.associationText}</span>
            <img src="${branding.sidebarLogo}" class="img-fluid" style="width:100px;height:40px;object-fit:contain;" alt="Partner Logo" />
          </div>
        </div>
      </div>
    </div>
  </header>

  <!-- Thank You Content -->
  <section class="thankyou-hero">
    <div class="thankyou-card">
      <div class="thankyou-icon">
        <svg viewBox="0 0 24 24">
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
          <polyline points="22 4 12 14.01 9 11.01"/>
        </svg>
      </div>
      <h2>Thank You!</h2>
      <p>for your enquiry. Someone from our team at <strong>${hero.title}</strong> will be in touch with you shortly.</p>
      <a href="index.html" class="back-home-btn">← Back to Home</a>
    </div>
  </section>

  <!-- Footer (same as main page) -->
  <footer class="footer text-center font-weight-300 text-white m-0" style="background-color:${theme.primaryColor};">
    <p class="text-center text-white px-1" style="font-size:10px;">Disclaimer: We act as a marketing service partner and authorized enrollment partner only. Colleges holds the right to request the change or removal of any non-relevant content.</p>
    <p class="text-white pt-2">${branding.footerCopyright}</p>
  </footer>

  ${conversionSnippet}

  <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"></script>
  <script src="js/index.js"></script>
</body>
</html>`;
};
