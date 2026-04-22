export const getTemplate = (config) => {
  const { branding, hero, why, courses, recruiters, about, theme, sections, tracking, contact, modals } = config;

  const gtmId = tracking?.gtmId || '';
  const submissionType = tracking?.submissionType || 'googlesheet';
  const apiUrl = tracking?.apiUrl || '';
  const googleSheetUrl = tracking?.googleSheetUrl || '';
  const thankyouPage = tracking?.thankyouPage || 'thankyou.html';

  const phone = contact?.phone || '';
  const whatsappNumber = contact?.whatsappNumber || '';
  const whatsappMessage = encodeURIComponent(contact?.whatsappMessage || 'Hello! I would like to know more.');
  const currentState = contact?.currentState || '';
  const preferredCollege = contact?.preferredCollege || '';
  const level = contact?.level || '';
  const stream = contact?.stream || '';

  const gtmHeadSnippet = gtmId ? `
  <!-- Google Tag Manager -->
  <script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
  new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
  j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
  'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
  })(window,document,'script','dataLayer','${gtmId}');<\\/script>
  <!-- End Google Tag Manager -->` : '';

  const gtmBodySnippet = gtmId ? `
  <!-- Google Tag Manager (noscript) -->
  <noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${gtmId}"
  height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
  <!-- End Google Tag Manager (noscript) -->` : '';

  // Reusable hidden form fields
  const hiddenFields = `
                          <input name="ip_city" type="hidden" value="">
                          <input name="current_city" type="hidden" value="">
                          <input name="current_state" type="hidden" value="${currentState}">
                          <input name="preferred_city" type="hidden" value="">
                          <input name="preferred_state" type="hidden" value="">
                          <input name="location_id" type="hidden" value="">
                          <input name="source_url" type="hidden" value="">
                          <input name="preferred_college" type="hidden" value="${preferredCollege}">
                          <input name="utm_source" type="hidden" value="">
                          <input name="utm_medium" type="hidden" value="">
                          <input name="utm_keyword" type="hidden" value="">
                          <input name="utm_keyword_id" type="hidden" value="">
                          <input name="utm_campaign" type="hidden" value="">
                          <input name="utm_campaign_id" type="hidden" value="">
                          <input name="utm_adgroup" type="hidden" value="">
                          <input name="utm_adgroup_id" type="hidden" value="">
                          <input name="level" type="hidden" value="${level}">
                          <input name="stream" type="hidden" value="${stream}">
                          <input name="course" type="hidden" value="">
                          <input name="degree" type="hidden" value="">`;

  // Reusable modal form body
  const modalFormFields = (submitClass) => `
              <div class="contact_fild ${submitClass}">
                <form class="enquiry-form mt-4" method="post">
                  <div class="form-group">
                    <input maxlength="255" name="name" oninput="this.setCustomValidity('');"
                      oninvalid="this.setCustomValidity('Enter a Valid Name');" pattern="^[A-Za-z0-9 \\.]+$"
                      placeholder="Name*" required="" class="form-control">
                  </div>
                  <div class="form-group">
                    <input type="tel" class="form-control" maxlength="10" name="phoneNumber"
                      oninput="this.setCustomValidity('');"
                      oninvalid="this.setCustomValidity('Enter your 10 digit Mobile Number (starting with 6,7,8,9)');"
                      pattern="^[6-9]\\d{9}$" placeholder="Phone" required="">
                  </div>
                  <div class="form-group">
                    <input type="email" class="form-control" name="email" placeholder="Email" required="">
                    ${hiddenFields}
                  </div>
                  <p class="text-center form_disclaimer">
                    By proceeding ahead you expressly agree to the <a href='https://degreefyd.com/terms-and-conditions'>terms of use</a> and <a href='https://degreefyd.com/privacy-policy'>privacy policy</a>
                  </p>
                  <button type="submit" class="btn_submit" style="background-color:${theme.primaryColor};">${hero.submitBtnText || 'Submit Now'}</button>
                </form>
              </div>`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta content="IE=edge" http-equiv="X-UA-Compatible" />
  <meta content="width=device-width, initial-scale=1" name="viewport" />
  <title>${branding.pageTitlePrefix ? branding.pageTitlePrefix + ' - ' : ''}${hero.title}</title>
  ${branding.metaDescription ? `<meta name="description" content="${branding.metaDescription}" />` : ''}
  ${branding.metaKeywords ? `<meta name="keywords" content="${branding.metaKeywords}" />` : ''}

  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.1/css/all.min.css" crossorigin="anonymous" referrerpolicy="no-referrer" />
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-EVSTQN3/azprG1Anm3QDgpJLIm9Nao0Yz1ztcQTwFspd3yD65VohhpuuCOmLASjC" crossorigin="anonymous">
  <link href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.carousel.min.css" rel="stylesheet" />
  <link href="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/assets/owl.theme.default.min.css" rel="stylesheet" />
  <link href="css/style.css" rel="stylesheet" />
  <link href="https://cdnjs.cloudflare.com/ajax/libs/animate.css/4.1.1/animate.min.css" rel="stylesheet" />
  <link crossorigin="anonymous" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css" referrerpolicy="no-referrer" rel="stylesheet" />
  ${gtmHeadSnippet}

  <style>
    :root {
      --primary-color: ${theme.primaryColor};
      --secondary-color: ${theme.secondaryColor};
      --btn-bg: ${theme.buttonBgColor || theme.primaryColor};
      --btn-text: ${theme.buttonTextColor || '#ffffff'};
      
      --hero-title: ${theme.heroTitleColor || '#ffffff'};
      --hero-subtitle: ${theme.heroSubtitleColor || '#ffffff'};
      
      --why-bg: ${theme.whySectionBg || '#fdf7f2'};
      --why-title: ${theme.whyTitleColor || '#1a1a1a'};
      
      --programmes-bg: ${theme.programmesSectionBg || '#ffffff'};
      --programmes-title: ${theme.programmesTitleColor || '#1a1a1a'};
      
      --recruiters-bg: ${theme.recruitersSectionBg || '#ffffff'};
      --recruiters-title: ${theme.recruitersTitleColor || '#1a1a1a'};
      
      --about-bg: ${theme.aboutSectionBg || theme.primaryColor};
      --about-title: ${theme.aboutTitleColor || '#ffffff'};
      --about-text: ${theme.aboutTextColor || '#ffffff'};
      
      --footer-bg: ${theme.footerBg || theme.primaryColor};
      --footer-text: ${theme.footerTextColor || '#ffffff'};
    }
    .bc-img01 { background-image: url('${hero.bgCover}') !important; }

    /* ── SECTION SPECIFIC OVERRIDES ── */
    .main_ban h1 { color: var(--hero-title) !important; }
    .main_ban h2 { color: var(--hero-subtitle) !important; }
    
    .placements-sec { background-color: var(--why-bg) !important; border: none !important; }
    .placements-sec h3 { color: var(--why-title) !important; }
    
    .courses-section { background-color: var(--programmes-bg) !important; }
    .courses-section h3 { color: var(--programmes-title) !important; }
    
    .partner-section { background-color: var(--recruiters-bg) !important; }
    .partner-section h3 { color: var(--recruiters-title) !important; }
    
    .Students-section { background-color: var(--about-bg) !important; }
    .Students-section h3, .Students-section span { color: var(--about-title) !important; }
    .about-content p { color: var(--about-text) !important; }

    /* ── BUTTONS ── */
    .btn_submit { background-color: var(--btn-bg) !important; color: var(--btn-text) !important; border: none !important; }
    .learn-more-btn { color: var(--btn-bg) !important; border-color: var(--btn-bg) !important; }
    .learn-more-btn:hover { background-color: var(--btn-bg) !important; color: var(--btn-text) !important; }
    .unlock-fee-btn { color: var(--btn-bg) !important; border-color: var(--btn-bg) !important; }
    .unlock-fee-btn:hover { background-color: var(--btn-bg) !important; color: var(--btn-text) !important; }
    .experts-btn { color: var(--btn-bg) !important; border-color: var(--btn-bg) !important; }
    .experts-btn:hover { background-color: var(--btn-bg) !important; color: var(--btn-text) !important; }

    .why-college-name { color: var(--primary-color) !important; }
    .programmes-highlight { color: var(--primary-color) !important; }
    .recruiters-highlight { color: var(--primary-color) !important; }

    /* ── ACCENT / SECONDARY COLOR ── */
    .dsu-addmission h1 { border-bottom: none !important; padding-bottom: 8px; display: inline-block; }
    .courses-item:hover { border-bottom: 3px solid var(--secondary-color) !important; }
    .applyBox { border-top: none !important; border-radius: 12px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.1); }
    .widget-title h3::after { content: ''; display: block; width: 60px; height: 3px; background: var(--secondary-color); margin: 8px auto 0; border-radius: 2px; }

    /* ── Sticky sidebar nav apply-now button ── */
    .sideNavi-item a[data-bs-target] {
      background-color: var(--btn-bg) !important;
      color: var(--btn-text) !important;
    }

    /* ── WhatsApp float ── */
    .whatsapp-float { position:fixed; bottom:30px; right:20px; background-color:#25D366; color:white; border-radius:50%; width:55px; height:55px; display:flex; align-items:center; justify-content:center; text-decoration:none; box-shadow:0 2px 5px rgba(0,0,0,0.3); z-index:1000; }
    .whatsapp-float:hover { color: white; transform: scale(1.1); }
    @media (max-width: 768px) { .whatsapp-float { bottom: 60px !important; } .call-button { color: #000 !important; } }

    footer.footer { background-color: var(--footer-bg) !important; color: var(--footer-text) !important; }
    footer.footer p { color: var(--footer-text) !important; }
  </style>
</head>
<body>
  ${gtmBodySnippet}

  <!-- Header -->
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

  <!-- Hero section -->
  <section class="position-relative main_ban">
    <div class="bc-img01 py-5">
      <div class="container">
        <div class="row pt-10">
          <div class="mobile banners-main">
            <img class="img-fluid" src="${hero.bgCover}" />
          </div>
          <div class="col-lg-7 col-md-12 leftsec_content">
            <div class="dsu-addmission position-relative zIndex2">
              <br/><br/><br/><br/>
              <h1 class="wow fadeInUp">${hero.title}
                <h2 class="wow fadeInUp" style="font-weight:normal;">${hero.subtitle}</h2>
              </h1>
            </div>
          </div>
          <div class="col-lg-5 col-md-12 rightsec_content">
            <div class="dsu-intro">
              <div class="wow flipInY" id="applyBox">
                <div class="applyBox">
                  <div class="dsu-form">
                    <div class="frmBg">
                      <h4 class="font-weight-300 mb-3">${hero.admissionHeading}</h4>
                      <span class="font-weight-300 text-dark fw-bold">${hero.admissionSubheading}</span>
                    </div>
                    <div class="contact_fild CLDGen_PrimaryFORM_Submit">
                      <form class="enquiry-form mt-4" method="post">
                        <div class="form-group">
                          <input maxlength="255" name="name" oninput="this.setCustomValidity('');" oninvalid="this.setCustomValidity('Enter a Valid Name');" pattern="^[A-Za-z0-9 \\.]+$" placeholder="Name*" required="" class="form-control">
                        </div>
                        <div class="form-group">
                          <input type="tel" class="form-control" maxlength="10" name="phoneNumber" oninput="this.setCustomValidity('');" oninvalid="this.setCustomValidity('Enter your 10 digit Mobile Number');" pattern="^[6-9]\\d{9}$" placeholder="Phone" required="">
                        </div>
                        <div class="form-group">
                          <input type="email" class="form-control" name="email" placeholder="Email" required="">
                          ${hiddenFields}
                        </div>
                        <p class="text-center form_disclaimer">${hero.formDisclaimer || 'By proceeding ahead you expressly agree to the admissioncafe terms of use'}</p>
                        <button type="submit" class="btn_submit" style="background-color:${theme.primaryColor};">${hero.submitBtnText || 'Submit Now'}</button>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Why Section -->
  <section class="position-relative py-5 placements-sec">
    <div class="container">
      <div class="widget-title text-center mb-4">
        <h3 class="font-weight-900">
          <span>${sections.whyPrefix} </span><span class="why-college-name">${hero.title}</span>
        </h3>
      </div>
      <div class="row py-0 pt-2">
        <div class="owl-carousel owl-theme" id="whyy-slider">
          ${why.map(item => `
          <div class="item">
            <div class="item-assured text-center" data-bs-target="#know_more" data-bs-toggle="modal">
              <div class="job-assues">
                <img src="${item.icon}" alt="icon" class="img-fluid">
                <h2>${item.text}</h2>
              </div>
            </div>
          </div>`).join('\n')}
        </div>
      </div>
      <div class="apply-btns mt-5 mb-3 text-center">
        <div class="blog-text CLDGen_Exploremore_Click">
          <a class="learn-more-btn" data-bs-target="#know_more" data-bs-toggle="modal" href="">${sections.learnMoreText}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Programmes Section -->
  <section class="courses-section py-4 position-relative">
    <div class="container">
      <div class="widget-title text-center mb-3">
        <h3 class="font-weight-900">${sections.programmesPrefix} <span class="programmes-highlight">${sections.programmesHighlight}</span></h3>
        <p>${sections.programmesSubtitle}</p>
      </div>
      <div class="d-flex align-content-center flex-wrap justify-content-center mt-4">
        ${courses.map(course => `
        <div class="courses-item shadow mt-3 CLDGen_CourseBoxCTA_Click">
          <a data-bs-target="#cse" data-bs-toggle="modal" href="">
            <div class="courses-img">
              <img alt="${course.name}" class="img-fluid" src="${course.image}" />
            </div>
            <div class="courses-content text-center">
              <div class="courses-full w-100">${course.name}</div>
            </div>
          </a>
        </div>`).join('\n')}
        <div class="apply-btns mt-5 mb-4 mx-auto w-100 text-center">
          <div class="blog-text CLDGen_CourseEMCTA_Click">
            <a class="unlock-fee-btn" data-bs-target="#explore_more" data-bs-toggle="modal" href="">${sections.unlockFeeText}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Recruiters Section -->
  <section class="partner-section pt-5 pb-5 position-relative">
    <div class="container">
      <div class="widget-title text-center">
        <h3 class="font-weight-900">${sections.recruitersPrefix} <span class="recruiters-highlight">${sections.recruitersHighlight}</span></h3>
      </div>
      <div class="sec1Head mx-5 mt-5">
        <div class="owl-carousel owl-theme" id="client-slider">
          ${recruiters.map(rec => `
          <div class="text-center">
            <div class="position-relative">
              <img alt="recruiter" class="img-fluid" src="${rec.image}" />
            </div>
          </div>`).join('\n')}
        </div>
        <div class="apply-btns mt-5 mb-3 text-center">
          <div class="blog-text CLDGen_CollegesCECTA_Click">
            <a class="experts-btn" data-bs-target="#talk-expert" data-bs-toggle="modal" href="">${sections.talkToExpertsText}</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- About Section -->
  <section class="Students-section pt-4 pb-3 position-relative">
    <div class="container">
      <div class="widget-title text-center mb-3">
        <h3 class="font-weight-900 text-white">About <span class="text-white">${about.title}</span></h3>
      </div>
      <div class="row">
        <div class="about-content text-white">
          ${about.paragraphs.map(p => `<p class="mb-3">${p}</p>`).join('\n')}
        </div>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer text-center font-weight-300 text-white m-0" style="background-color:${theme.primaryColor};">
    <p class="text-center text-white px-1" style="font-size:10px;">Disclaimer: ${branding.footerDisclaimer || 'We act as a marketing service partner and authorized enrollment partner only.'}</p>
    <p class="text-white pt-2">${branding.footerCopyright}</p>
  </footer>

  <a href="#" id="back-top" title="Back To Top"></a>

  <!-- Sticky Sidebar Nav -->
  <div class="sideNavi" id="sideNavi" style="display:none;">
    <div class="sideNavi-flex">
      ${phone ? `
      <div class="sideNavi-item CLDGen_Sticky_ApplyNow_Click">
        <a href="tel:${phone}" class="call-button">
          <i class="fa-solid fa-phone" style="margin-right:8px;"></i>${phone}
        </a>
      </div>` : ''}
      <div class="sideNavi-item CLDGen_Sticky_ApplyNow_Click mobile">
        <a style="background-color:${theme.primaryColor} !important; color:white !important;"
           data-bs-target="#know_more" data-bs-toggle="modal" href="">${contact?.applyNowText || 'Apply Now'}</a>
      </div>
    </div>
  </div>

  ${whatsappNumber ? `
  <!-- WhatsApp Float Button -->
  <a href="https://wa.me/${whatsappNumber}?text=${whatsappMessage}" target="_blank" class="whatsapp-float">
    <i class="fa-brands fa-whatsapp" style="font-size:28px;"></i>
  </a>` : ''}

  <!-- Loader -->
  <div class="loader_outer">
    <div class="loader"></div>
  </div>

  <!-- ═══ MODALS ═══ -->

  <!-- Modal: Unlock Fee Details (#explore_more) -->
  <div class="modal fade" id="explore_more" role="dialog">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="form-right-sec">
          <div class="modal-header">
            <button class="close" data-bs-dismiss="modal" type="button">×</button>
            <h4 class="modal-title">${modals?.feeTitle || 'Register Now For Free To Get'} <span class="text-orange">${modals?.feeHighlight || 'Fee Structure'}</span></h4>
            <p class="pop-pre">${modals?.feeSubtitle || 'Get quick insights about ranking, infrastructure and more!'}</p>
          </div>
          <div class="modal-body">
            ${modalFormFields('CLDGen_CourseEMPopup_Submit')}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal: Know More / Why (#know_more) -->
  <div class="modal fade" id="know_more" role="dialog">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="form-right-sec">
          <div class="modal-header">
            <button class="close" data-bs-dismiss="modal" type="button">×</button>
            <h4 class="modal-title">${modals?.knowMoreTitle || 'Register For Free to'} <span class="text-orange">${modals?.knowMoreHighlight || 'Know More!'}</span></h4>
            <p>${modals?.knowMoreSubtitle || 'Get quick insights about ranking, infrastructure and more!'}</p>
          </div>
          <div class="modal-body">
            ${modalFormFields('CLDGen_Exploremore_Submit')}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal: Course (#cse) -->
  <div class="modal fade" id="cse" role="dialog">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="form-right-sec">
          <div class="modal-header">
            <button class="close" data-bs-dismiss="modal" type="button">×</button>
            <h4 class="modal-title">${modals?.courseTitle || 'Register Now to Know About The'} <span class="text-orange">${modals?.courseHighlight || 'Course'}</span> Details</h4>
            <p class="pop-pre">${modals?.courseSubtitle || 'Get a detailed fee structure for your selected course'}</p>
          </div>
          <div class="modal-body">
            ${modalFormFields('CLDGen_CoursePopup_Submit')}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Modal: Talk to Expert (#talk-expert) -->
  <div class="modal fade" id="talk-expert" role="dialog">
    <div class="modal-dialog">
      <div class="modal-content">
        <div class="form-right-sec">
          <div class="modal-header">
            <button class="close" data-bs-dismiss="modal" type="button">×</button>
            <h4 class="modal-title">${modals?.expertTitle || 'Schedule a'} <span class="text-orange">${modals?.expertHighlight || 'Free Counselling'}</span> with Industry Experts</h4>
            <p class="pop-pre">${modals?.expertSubtitle || 'Clear doubts regarding the admission process & fee structure etc.'}</p>
          </div>
          <div class="modal-body">
            ${modalFormFields('CLDGen_CourseEMPopup_Submit')}
          </div>
        </div>
      </div>
    </div>
  </div>

  <!-- Scripts -->
  <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.7.1/jquery.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.0.2/dist/js/bootstrap.bundle.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/wow/1.1.2/wow.min.js"></script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/OwlCarousel2/2.3.4/owl.carousel.min.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/sweetalert2@11"></script>
  <script src="js/index.js"></script>

  <!-- ═══ DYNAMIC LEAD HANDLER ═══ -->
  <script>
  (function() {
    var SUBMISSION_TYPE = '${submissionType}';
    var API_URL = '${apiUrl}';
    var GOOGLE_SHEET_URL = '${googleSheetUrl}';
    var THANKYOU_PAGE = '${thankyouPage}';

    function getUTMParams() {
      var params = new URLSearchParams(window.location.search);
      return {
        utm_source: params.get('utm_source') || '',
        utm_medium: params.get('utm_medium') || '',
        utm_campaign: params.get('utm_campaign') || '',
        utm_term: params.get('utm_term') || '',
        utm_content: params.get('utm_content') || '',
        gclid: params.get('gclid') || '',
        gad_source: params.get('gad_source') || '',
        source_url: window.location.href,
        source: 'Landing Page'
      };
    }

    async function handleSubmit(e) {
      e.preventDefault();
      var form = e.target;
      var btn = form.querySelector('button[type="submit"]');
      var origText = btn ? btn.innerHTML : '';
      if (btn) { btn.disabled = true; btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...'; }
      document.querySelector('.loader_outer') && (document.querySelector('.loader_outer').style.display = 'flex');

      var formData = new FormData(form);
      var data = Object.fromEntries(formData.entries());
      var payload = Object.assign({}, data, getUTMParams());

      try {
        if (SUBMISSION_TYPE === 'api' && API_URL) {
          var res = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('API error: ' + res.status);
        } else if (GOOGLE_SHEET_URL) {
          await fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
        }
        setTimeout(function() { window.location.href = THANKYOU_PAGE; }, 400);
      } catch (err) {
        console.error('Submission failed:', err);
        if (btn) { btn.disabled = false; btn.innerHTML = origText; }
        document.querySelector('.loader_outer') && (document.querySelector('.loader_outer').style.display = 'none');
        if (typeof Swal !== 'undefined') {
          Swal.fire({ title: 'Submission Failed', text: 'Please check your connection and try again.', icon: 'error' });
        } else {
          alert('Submission failed. Please try again.');
        }
      }
    }

    // Fill UTM hidden fields (for legacy support)
    document.addEventListener('DOMContentLoaded', function() {
      var params = new URLSearchParams(window.location.search);
      document.querySelectorAll('input[name="source_url"]').forEach(function(el){ el.value = window.location.href; });
      document.querySelectorAll('input[name="utm_source"]').forEach(function(el){ el.value = params.get('utm_source') || ''; });
      document.querySelectorAll('input[name="utm_medium"]').forEach(function(el){ el.value = params.get('utm_medium') || ''; });
      document.querySelectorAll('input[name="utm_campaign"]').forEach(function(el){ el.value = params.get('utm_campaign') || ''; });
      document.querySelectorAll('input[name="utm_keyword"]').forEach(function(el){ el.value = params.get('utm_keyword') || ''; });
      document.querySelectorAll('input[name="gclid"]').forEach(function(el){ el.value = params.get('gclid') || ''; });
      document.querySelectorAll('form').forEach(function(f) {
        f.addEventListener('submit', handleSubmit);
      });
    });
  })();
  <\/script>

</body>
</html>`;
};
