import React, { useState, useEffect, useRef } from 'react';
import { getTemplate } from './template';
import { getThankyouTemplate } from './thankyou_template';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import {
  Download,
  Trash2,
  Monitor,
  Smartphone,
  Layout,
  Palette,
  Type,
  Image as ImageIcon,
  Upload,
  Info,
  Star,
  Users,
  Layers,
  BookOpen,
  Globe,
  ChevronDown,
  ChevronUp,
  Zap,
  Tag,
  Radio,
} from 'lucide-react';
import './App.css';

const initialConfig = {
  branding: {
    logo: 'images/logo.png',
    sidebarLogo: 'images/logo.webp',
    associationText: 'in Association with',
    footerCopyright: 'Copyrights © 2026 SB Education Services All Rights Reserved.',
    footerDisclaimer: 'We act as a marketing service partner and authorized enrollment partner only. Colleges holds the right to request the change or removal of any non-relevant content.',
    pageTitlePrefix: 'sbeducation',       // e.g. "sbeducation - BM Group..."
    metaDescription: '',
    metaKeywords: '',
  },
  hero: {
    title: 'BM Group of Institutions',
    subtitle: 'BM College of Education | BM College of Pharmacy',
    bgCover: 'images/bgcover',
    admissionHeading: 'Admissions Open For 2026',
    admissionSubheading: 'Enter Your Details for Free Counselling',
    formDisclaimer: 'By proceeding ahead you expressly agree to the admissioncafe terms of use',
    submitBtnText: 'Submit Now',
  },
  contact: {
    phone: '7878246418',             // sticky sidebar phone
    whatsappNumber: '',              // leave blank to hide WhatsApp button
    whatsappMessage: 'Hello! I would like to know more.',
    applyNowText: 'Apply Now',
    currentState: 'delhi',           // hidden form field
    preferredCollege: '',
    level: 'pg',
    stream: 'management',
  },
  theme: {
    // Global overrides if needed, but we'll prioritize section colors
    primaryColor: '#7a8523',
    secondaryColor: '#f79122',
    buttonBgColor: '#7a8523',
    buttonTextColor: '#ffffff',
    
    navbarBg: '#ffffff',
    navbarTextColor: '#6c757d',
    
    heroTitleColor: '#ffffff',
    heroSubtitleColor: '#ffffff',
    heroFormBg: '#ffffff',
    heroFormTextColor: '#333333',
    
    whySectionBg: '#fdf7f2',
    whyTitleColor: '#1a1a1a',
    whyBoxBg: '#ffffff',
    whyBoxTextColor: '#7a8523',
    
    programmesSectionBg: '#ffffff',
    programmesTitleColor: '#1a1a1a',
    programmesCardBg: '#ffffff',
    programmesCardTextColor: '#333333',
    
    recruitersSectionBg: '#ffffff',
    recruitersTitleColor: '#1a1a1a',
    
    aboutSectionBg: '#7a8523',
    aboutTitleColor: '#ffffff',
    aboutTextColor: '#ffffff',
    
    footerBg: '#7a8523',
    footerTextColor: '#ffffff',
  },
  modals: {
    // "Unlock Fee Details" modal
    feeTitle: 'Register Now For Free To Get',
    feeHighlight: 'Fee Structure',
    feeSubtitle: 'Get quick insights about ranking, infrastructure and more!',
    // "Learn More / Why" modal
    knowMoreTitle: 'Register For Free to',
    knowMoreHighlight: 'Know More!',
    knowMoreSubtitle: 'Get quick insights about ranking, infrastructure and more!',
    // Course card modal
    courseTitle: 'Register Now to Know About The',
    courseHighlight: 'Course',
    courseSubtitle: 'Get a detailed fee structure for your selected course',
    // Talk to Experts modal
    expertTitle: 'Schedule a',
    expertHighlight: 'Free Counselling',
    expertSubtitle: 'Clear doubts regarding the admission process & fee structure etc.',
  },
  sections: {
    whyPrefix: 'Why',
    learnMoreText: 'LEARN MORE',
    programmesPrefix: 'Programmes',
    programmesHighlight: 'Offered',
    programmesSubtitle: 'Advance your career by choosing a course that interest you the most.',
    unlockFeeText: 'Unlock Fee Details',
    recruitersPrefix: 'Top Recruiters',
    recruitersHighlight: 'Companies',
    talkToExpertsText: 'Talk To Our Experts',
  },
  why: [
    { id: 1, icon: 'images/certificate.png', text: '₹30 LPA Highest Package' },
    { id: 2, icon: 'images/consultation.png', text: '3 Institutions' },
    { id: 3, icon: 'images/candidate.png', text: '17+ Programs' },
    { id: 4, icon: 'images/online-class.png', text: 'Advanced Technical Facilities' }
  ],
  courses: [
    { id: 1, image: 'images/Engineer.jpg', name: 'Management and IT' },
    { id: 2, image: 'images/img2.jpeg', name: 'Engineering' },
    { id: 3, image: 'images/img3.jpeg', name: 'Diploma' },
    { id: 4, image: 'images/education.jpg', name: 'Education' },
    { id: 5, image: 'images/img8.jpg', name: 'Pharmacy' }
  ],
  recruiters: [
    { id: 1, image: 'https://i.pinimg.com/1200x/55/0d/c9/550dc94d8f5711000972ec98b997ac93.jpg' },
    { id: 2, image: 'https://i.pinimg.com/1200x/ca/b4/1b/cab41b8b072053584102f8567f6ecce5.jpg' },
    { id: 3, image: 'images/logo-new8.png' },
    { id: 4, image: 'images/logo-new9.png' },
    { id: 5, image: 'https://i.pinimg.com/736x/5b/ac/94/5bac942d02e70ce67498bf2ff04efe97.jpg' },
    { id: 6, image: 'images/logo-new10.png' }
  ],
  about: {
    title: 'About BM Group of Institutions (BMGI)',
    paragraphs: [
      "BM Group of Institutions is managed by Mata Kaushalya Devi Charitable Trust, Gurugram under the encouraging patronage of prominent educationists of the Gurugram region of Haryana.",
      "The infrastructure is equipped with modern amenities, including smart classrooms, advanced high-tech laboratories for specialized technical training, a well-stocked digital library, seminar halls, and comprehensive hostel facilities for students.",
      "The BM Group of Institutions (BMGI) offers a wide range of academic programs from diplomas to postgraduate degrees.",
      "Strong industry connections and dedicated placement support ensure that students get ample opportunities for internships and career placements in reputed organizations. The institution continuously works towards shaping future professionals with competence, confidence, and ethical values."
    ]
  },
  tracking: {
    gtmId: '',
    thankyouGtmId: '',
    conversionLabel: '',
    submissionType: 'googlesheet',
    googleSheetUrl: '',
    apiUrl: '',
    thankyouPage: 'thankyou.html'
  }
};


// Collapsible section component
function AccordionSection({ icon, title, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="accordion-section">
      <button className="accordion-header" onClick={() => setOpen(o => !o)}>
        <span className="accordion-icon">{icon}</span>
        <span className="accordion-title">{title}</span>
        <span className="accordion-chevron">{open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}</span>
      </button>
      {open && <div className="accordion-body animate-in">{children}</div>}
    </div>
  );
}

function App() {
  const [config, setConfig] = useState(initialConfig);
  const [activeTab, setActiveTab] = useState('design');
  const [previewMode, setPreviewMode] = useState('desktop');
  const [imageFiles, setImageFiles] = useState({});
  const iframeRef = useRef(null);

  useEffect(() => {
    updatePreview();
  }, [config]);

  const updatePreview = () => {
    if (iframeRef.current) {
      const doc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
      doc.open();
      doc.write(getTemplate(config));
      doc.close();
    }
  };

  const handleInputChange = (section, field, value) => {
    setConfig(prev => ({
      ...prev,
      [section]: { ...prev[section], [field]: value }
    }));
  };

  const handleArrayChange = (section, index, field, value) => {
    setConfig(prev => {
      const newArray = [...prev[section]];
      newArray[index] = { ...newArray[index], [field]: value };
      return { ...prev, [section]: newArray };
    });
  };

  const handleImageUpload = (e, section, field, index = null) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target.result;
        // We store the dataUrl for preview and export, but we'll also keep track of the filename
        const fileName = `images/${file.name}`;
        setImageFiles(prev => ({ ...prev, [fileName]: file }));
        
        if (index !== null) {
          handleArrayChange(section, index, field, dataUrl);
        } else {
          handleInputChange(section, field, dataUrl);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const getImagePath = (path) => {
    if (!path) return '';
    if (path.startsWith('data:') || path.startsWith('http')) return path;
    // For local development preview, we might need to handle 'images/' prefix
    return path;
  };

  const downloadProject = async () => {
    const zip = new JSZip();
    // Main landing page
    zip.file("index.html", getTemplate(config));
    // Thank you page (same header/footer/colors, dynamic GTM)
    zip.file("thankyou.html", getThankyouTemplate(config));
    // Images
    const imgFolder = zip.folder("images");
    for (const [name, file] of Object.entries(imageFiles)) {
      imgFolder.file(name.replace('images/', ''), file);
    }
    const content = await zip.generateAsync({ type: "blob" });
    saveAs(content, "website-package.zip");
  };

  return (
    <div className="builder-layout">
      {/* -- LEFT SIDEBAR EDITOR -- */}
      <aside className="editor-sidebar">
        <div className="sidebar-header">
          <div className="brand">
            <img src="https://degreefyd.com/images/logo_eqxzlm.webp" alt="Degreefyd Logo" style={{ height: '32px', width: 'auto' }} />
          </div>
        </div>

        <div className="sidebar-tabs">
          <button className={`tab ${activeTab === 'design' ? 'active' : ''}`} onClick={() => setActiveTab('design')}>
            Design
          </button>
          <button className={`tab ${activeTab === 'tracking' ? 'active' : ''}`} onClick={() => setActiveTab('tracking')}>
            Tracking
          </button>
        </div>

        <div className="sidebar-content">

          {/* ═══════════════ DESIGN TAB ═══════════════ */}
          {activeTab === 'design' && (
            <div className="animate-in scrollable-panel">
              
              {/* ── Global Theme ── */}
              <AccordionSection icon={<Palette size={14}/>} title="Global Brand Theme">
                <div className="form-group">
                  <label>Primary Brand Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.primaryColor} onInput={e => handleInputChange('theme', 'primaryColor', e.target.value)} />
                    <input type="text" value={config.theme.primaryColor} onChange={e => handleInputChange('theme', 'primaryColor', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Accent / Highlights Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.secondaryColor} onInput={e => handleInputChange('theme', 'secondaryColor', e.target.value)} />
                    <input type="text" value={config.theme.secondaryColor} onChange={e => handleInputChange('theme', 'secondaryColor', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Button Background</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.buttonBgColor} onInput={e => handleInputChange('theme', 'buttonBgColor', e.target.value)} />
                    <input type="text" value={config.theme.buttonBgColor} onChange={e => handleInputChange('theme', 'buttonBgColor', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Button Text Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.buttonTextColor} onInput={e => handleInputChange('theme', 'buttonTextColor', e.target.value)} />
                    <input type="text" value={config.theme.buttonTextColor} onChange={e => handleInputChange('theme', 'buttonTextColor', e.target.value)} />
                  </div>
                </div>
              </AccordionSection>

              {/* ── Navbar ── */}
              <AccordionSection icon={<Globe size={14}/>} title="Navbar & Branding" defaultOpen>
                <div className="form-group">
                  <label>Association Text</label>
                  <input className="form-control" value={config.branding.associationText} onChange={e => handleInputChange('branding', 'associationText', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Logo</label>
                  <div className="image-upload">
                    <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'branding', 'logo')} style={{display:'none'}} id="logo-up" />
                    <label htmlFor="logo-up" className="image-upload-label">
                      {config.branding.logo ? (
                        <div className="img-preview-container">
                          <img src={getImagePath(config.branding.logo)} className="img-preview" alt="logo" />
                          <div className="img-overlay"><Upload size={20}/> Change Logo</div>
                        </div>
                      ) : (
                        <div className="img-placeholder"><Upload size={20}/> Upload Logo</div>
                      )}
                    </label>
                  </div>
                </div>
                <div className="form-group">
                  <label>Partner Logo</label>
                  <div className="image-upload">
                    <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'branding', 'sidebarLogo')} style={{display:'none'}} id="sidebar-logo-up" />
                    <label htmlFor="sidebar-logo-up" className="image-upload-label">
                      {config.branding.sidebarLogo ? (
                        <div className="img-preview-container">
                          <img src={getImagePath(config.branding.sidebarLogo)} className="img-preview" alt="partner" />
                          <div className="img-overlay"><Upload size={20}/> Change Logo</div>
                        </div>
                      ) : (
                        <div className="img-placeholder"><Upload size={20}/> Upload Partner Logo</div>
                      )}
                    </label>
                  </div>
                </div>
              </AccordionSection>

              {/* ── Contact & Sidebar ── */}
              <AccordionSection icon={<Smartphone size={14}/>} title="Contact & Sticky Bar">
                <div className="form-group">
                  <label>Sticky Phone Number</label>
                  <input className="form-control" value={config.contact.phone} onChange={e => handleInputChange('contact', 'phone', e.target.value)} />
                  <p className="field-info">Appears in the sticky sidebar on the right</p>
                </div>
                <div className="form-group">
                  <label>WhatsApp Number</label>
                  <input className="form-control" placeholder="e.g. 919999999999" value={config.contact.whatsappNumber} onChange={e => handleInputChange('contact', 'whatsappNumber', e.target.value)} />
                  <p className="field-info">Leave blank to hide floating WhatsApp button</p>
                </div>
                <div className="form-group">
                  <label>WhatsApp Default Message</label>
                  <textarea className="form-control" rows={2} value={config.contact.whatsappMessage} onChange={e => handleInputChange('contact', 'whatsappMessage', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Sticky "Apply Now" Text</label>
                  <input className="form-control" value={config.contact.applyNowText} onChange={e => handleInputChange('contact', 'applyNowText', e.target.value)} />
                </div>
              </AccordionSection>

              {/* ── Hero Section ── */}
              <AccordionSection icon={<Star size={14}/>} title="Hero Section">
                <div className="form-group">
                  <label>Title</label>
                  <input className="form-control" value={config.hero.title} onChange={e => handleInputChange('hero', 'title', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Hero Background</label>
                  <div className="image-upload">
                    <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'hero', 'bgCover')} style={{display:'none'}} id="bg-up" />
                    <label htmlFor="bg-up" className="image-upload-label">
                      {config.hero.bgCover ? (
                        <div className="img-preview-container">
                          <img src={getImagePath(config.hero.bgCover)} className="img-preview" alt="bg" />
                          <div className="img-overlay"><Upload size={20}/> Change Background</div>
                        </div>
                      ) : (
                        <div className="img-placeholder"><Upload size={20}/> Upload Background</div>
                      )}
                    </label>
                  </div>
                </div>
                <div className="form-group">
                  <label>Title Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.heroTitleColor} onInput={e => handleInputChange('theme', 'heroTitleColor', e.target.value)} />
                    <input type="text" value={config.theme.heroTitleColor} onChange={e => handleInputChange('theme', 'heroTitleColor', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Form Heading</label>
                  <input className="form-control" value={config.hero.admissionHeading} onChange={e => handleInputChange('hero', 'admissionHeading', e.target.value)} />
                </div>
              </AccordionSection>

              {/* ── Why Section ── */}
              <AccordionSection icon={<Layers size={14}/>} title="Why Section">
                <div className="form-group">
                  <label>Background Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.whySectionBg} onInput={e => handleInputChange('theme', 'whySectionBg', e.target.value)} />
                    <input type="text" value={config.theme.whySectionBg} onChange={e => handleInputChange('theme', 'whySectionBg', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Title Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.whyTitleColor} onInput={e => handleInputChange('theme', 'whyTitleColor', e.target.value)} />
                    <input type="text" value={config.theme.whyTitleColor} onChange={e => handleInputChange('theme', 'whyTitleColor', e.target.value)} />
                  </div>
                </div>
                
                <div className="subsection-title">Why Boxes</div>
                {config.why.map((item, i) => (
                  <div key={item.id} className="list-item">
                    <button className="btn-delete" onClick={() => setConfig(prev => ({ ...prev, why: prev.why.filter((_, idx) => idx !== i) }))}><Trash2 size={15}/></button>
                    <div className="form-group">
                      <label>Box Text</label>
                      <input className="form-control" value={item.text} onChange={e => handleArrayChange('why', i, 'text', e.target.value)} />
                    </div>
                    <div className="form-group mb-0">
                      <label>Icon</label>
                      <div className="image-upload" style={{padding:'8px'}}>
                        <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'why', 'icon', i)} style={{display:'none'}} id={`why-icon-${i}`} />
                        <label htmlFor={`why-icon-${i}`} style={{cursor:'pointer', width:'100%', display:'block'}}>
                          {item.icon ? (
                            <div className="img-preview-container">
                              <img src={getImagePath(item.icon)} className="img-preview" alt="icon" />
                              <div className="img-overlay"><Upload size={14}/> Change</div>
                            </div>
                          ) : (
                            <div className="img-placeholder"><Upload size={16}/> Upload Icon</div>
                          )}
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
                <button className="btn-add" onClick={() => setConfig(prev => ({ ...prev, why: [...prev.why, { id: Date.now(), icon: '', text: 'New Benefit' }] }))}>+ Add Why Box</button>
              </AccordionSection>

              {/* ── Programmes Section ── */}
              <AccordionSection icon={<BookOpen size={14}/>} title="Programmes Section">
                <div className="form-group">
                  <label>Background Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.programmesSectionBg} onInput={e => handleInputChange('theme', 'programmesSectionBg', e.target.value)} />
                    <input type="text" value={config.theme.programmesSectionBg} onChange={e => handleInputChange('theme', 'programmesSectionBg', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Title Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.programmesTitleColor} onInput={e => handleInputChange('theme', 'programmesTitleColor', e.target.value)} />
                    <input type="text" value={config.theme.programmesTitleColor} onChange={e => handleInputChange('theme', 'programmesTitleColor', e.target.value)} />
                  </div>
                </div>

                <div className="subsection-title">Programme Cards</div>
                {config.courses.map((course, i) => (
                  <div key={course.id} className="list-item">
                    <button className="btn-delete" onClick={() => setConfig(prev => ({ ...prev, courses: prev.courses.filter((_, idx) => idx !== i) }))}><Trash2 size={15}/></button>
                    <div className="form-group">
                      <label>Course Name</label>
                      <input className="form-control" value={course.name} onChange={e => handleArrayChange('courses', i, 'name', e.target.value)} />
                    </div>
                    <div className="form-group mb-0">
                      <label>Image</label>
                      <div className="image-upload" style={{padding:'8px'}}>
                        <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'courses', 'image', i)} style={{display:'none'}} id={`course-${i}`} />
                        <label htmlFor={`course-${i}`} style={{cursor:'pointer', width:'100%', display:'block'}}>
                          {course.image ? (
                            <div className="img-preview-container">
                              <img src={getImagePath(course.image)} className="img-preview" alt={course.name} />
                              <div className="img-overlay"><Upload size={14}/> Change</div>
                            </div>
                          ) : (
                            <div className="img-placeholder"><Upload size={16}/> Upload Image</div>
                          )}
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
                <button className="btn-add" onClick={() => setConfig(prev => ({ ...prev, courses: [...prev.courses, { id: Date.now(), image: '', name: 'New Programme' }] }))}>+ Add Programme</button>
              </AccordionSection>

              {/* ── Recruiters Section ── */}
              <AccordionSection icon={<Users size={14}/>} title="Top Recruiters Section">
                <div className="form-group">
                  <label>Background Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.recruitersSectionBg} onInput={e => handleInputChange('theme', 'recruitersSectionBg', e.target.value)} />
                    <input type="text" value={config.theme.recruitersSectionBg} onChange={e => handleInputChange('theme', 'recruitersSectionBg', e.target.value)} />
                  </div>
                </div>
                <div className="subsection-title">Logos</div>
                {config.recruiters.map((rec, i) => (
                  <div key={rec.id} className="list-item">
                    <button className="btn-delete" onClick={() => setConfig(prev => ({ ...prev, recruiters: prev.recruiters.filter((_, idx) => idx !== i) }))}><Trash2 size={15}/></button>
                    <div className="image-upload" style={{padding:'8px'}}>
                      <input type="file" accept="image/*" onChange={e => handleImageUpload(e, 'recruiters', 'image', i)} style={{display:'none'}} id={`rec-${i}`} />
                      <label htmlFor={`rec-${i}`} style={{cursor:'pointer', width:'100%', display:'block'}}>
                        {rec.image ? (
                          <div className="img-preview-container">
                            <img src={getImagePath(rec.image)} className="img-preview" alt="recruiter" />
                            <div className="img-overlay"><Upload size={14}/> Change</div>
                          </div>
                        ) : (
                          <div className="img-placeholder"><Upload size={16}/> Upload Logo</div>
                        )}
                      </label>
                    </div>
                  </div>
                ))}
                <button className="btn-add" onClick={() => setConfig(prev => ({ ...prev, recruiters: [...prev.recruiters, { id: Date.now(), image: '' }] }))}>+ Add Recruiter</button>
              </AccordionSection>

              {/* ── About Section ── */}
              <AccordionSection icon={<Info size={14}/>} title="About Section">
                <div className="form-group">
                  <label>Section Background</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.aboutSectionBg} onInput={e => handleInputChange('theme', 'aboutSectionBg', e.target.value)} />
                    <input type="text" value={config.theme.aboutSectionBg} onChange={e => handleInputChange('theme', 'aboutSectionBg', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Title Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.aboutTitleColor} onInput={e => handleInputChange('theme', 'aboutTitleColor', e.target.value)} />
                    <input type="text" value={config.theme.aboutTitleColor} onChange={e => handleInputChange('theme', 'aboutTitleColor', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Text Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.aboutTextColor} onInput={e => handleInputChange('theme', 'aboutTextColor', e.target.value)} />
                    <input type="text" value={config.theme.aboutTextColor} onChange={e => handleInputChange('theme', 'aboutTextColor', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Section Title</label>
                  <input className="form-control" value={config.about.title} onChange={e => handleInputChange('about', 'title', e.target.value)} />
                </div>
                {config.about.paragraphs.map((p, i) => (
                  <div key={i} className="form-group">
                    <label>Paragraph {i + 1}</label>
                    <textarea className="form-control" rows={4} value={p} onChange={e => {
                      const newP = [...config.about.paragraphs];
                      newP[i] = e.target.value;
                      handleInputChange('about', 'paragraphs', newP);
                    }} />
                  </div>
                ))}
                <button className="btn-add" onClick={() => handleInputChange('about', 'paragraphs', [...config.about.paragraphs, 'New paragraph...'])}>+ Add Paragraph</button>
              </AccordionSection>

              {/* ── Footer ── */}
              <AccordionSection icon={<Layout size={14}/>} title="Footer">
                <div className="form-group">
                  <label>Background Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.footerBg} onInput={e => handleInputChange('theme', 'footerBg', e.target.value)} />
                    <input type="text" value={config.theme.footerBg} onChange={e => handleInputChange('theme', 'footerBg', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Text Color</label>
                  <div className="color-wrap">
                    <input type="color" className="color-picker" value={config.theme.footerTextColor} onInput={e => handleInputChange('theme', 'footerTextColor', e.target.value)} />
                    <input type="text" value={config.theme.footerTextColor} onChange={e => handleInputChange('theme', 'footerTextColor', e.target.value)} />
                  </div>
                </div>
                <div className="form-group">
                  <label>Copyright Text</label>
                  <input className="form-control" value={config.branding.footerCopyright} onChange={e => handleInputChange('branding', 'footerCopyright', e.target.value)} />
                </div>
              </AccordionSection>

            </div>
          )}

          {/* ═══════════════ TRACKING TAB ═══════════════ */}
          {activeTab === 'tracking' && (
            <div className="animate-in">

              {/* ── Form Submission ── */}
              <AccordionSection icon={<Zap size={14}/>} title="Form Submission" defaultOpen>
                <div className="form-group">
                  <label>Submission Mode</label>
                  <div className="radio-group">
                    <label className={`radio-option ${config.tracking.submissionType === 'googlesheet' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="submissionType"
                        value="googlesheet"
                        checked={config.tracking.submissionType === 'googlesheet'}
                        onChange={() => handleInputChange('tracking', 'submissionType', 'googlesheet')}
                      />
                      <span className="radio-icon">📊</span>
                      <span>Google Sheet</span>
                    </label>
                    <label className={`radio-option ${config.tracking.submissionType === 'api' ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="submissionType"
                        value="api"
                        checked={config.tracking.submissionType === 'api'}
                        onChange={() => handleInputChange('tracking', 'submissionType', 'api')}
                      />
                      <span className="radio-icon">🔌</span>
                      <span>API Endpoint</span>
                    </label>
                  </div>
                </div>

                {config.tracking.submissionType === 'googlesheet' && (
                  <div className="form-group">
                    <label>Google Sheet URL</label>
                    <input
                      className="form-control"
                      placeholder="https://script.google.com/macros/s/..."
                      value={config.tracking.googleSheetUrl}
                      onChange={e => handleInputChange('tracking', 'googleSheetUrl', e.target.value)}
                    />
                    <div className="sheet-guide">
                      <div className="guide-header"><Info size={14}/> Google Sheet Setup Guide</div>
                      <ol>
                        <li>Create a <strong>Google Sheet</strong> and name headers: <em>name, phoneNumber, email, utm_source...</em></li>
                        <li>Go to <strong>Extensions → Apps Script</strong> and paste the SiteFlow Lead Handler.</li>
                        <li>Click <strong>Deploy → New Deployment</strong> (Select "Web App", Execute as "Me", Access "Anyone").</li>
                        <li>Copy the <strong>Web App URL</strong> and paste it above.</li>
                      </ol>
                    </div>
                  </div>
                )}

                {config.tracking.submissionType === 'api' && (
                  <div className="form-group">
                    <label>API Endpoint URL</label>
                    <input
                      className="form-control"
                      placeholder="https://your-api.com/leads"
                      value={config.tracking.apiUrl}
                      onChange={e => handleInputChange('tracking', 'apiUrl', e.target.value)}
                    />
                    <p className="field-info">Form data will be POST'd as JSON to this URL</p>
                  </div>
                )}

                <div className="form-group">
                  <label>Thank You Page URL</label>
                  <input
                    className="form-control"
                    placeholder="thankyou.html"
                    value={config.tracking.thankyouPage}
                    onChange={e => handleInputChange('tracking', 'thankyouPage', e.target.value)}
                  />
                  <p className="field-info">Redirect after successful form submission</p>
                </div>
              </AccordionSection>

              {/* ── GTM – Index Page ── */}
              <AccordionSection icon={<Tag size={14}/>} title="GTM – Index Page">
                <div className="form-group">
                  <label>GTM Container ID</label>
                  <input
                    className="form-control"
                    placeholder="GTM-XXXXXXX"
                    value={config.tracking.gtmId}
                    onChange={e => handleInputChange('tracking', 'gtmId', e.target.value)}
                  />
                  <p className="field-info">e.g. GTM-ABC1234 — injected into &lt;head&gt; and &lt;body&gt; of index.html</p>
                </div>
                {config.tracking.gtmId && (
                  <div className="tracking-badge active">
                    ✅ GTM active on Index page: <strong>{config.tracking.gtmId}</strong>
                  </div>
                )}
                {!config.tracking.gtmId && (
                  <div className="tracking-badge inactive">⚠️ No GTM ID set — tracking is off</div>
                )}
              </AccordionSection>

              {/* ── GTM – Thank You Page ── */}
              <AccordionSection icon={<Tag size={14}/>} title="GTM – Thank You Page">
                <div className="form-group">
                  <label>GTM Container ID (Thank You)</label>
                  <input
                    className="form-control"
                    placeholder="GTM-XXXXXXX"
                    value={config.tracking.thankyouGtmId}
                    onChange={e => handleInputChange('tracking', 'thankyouGtmId', e.target.value)}
                  />
                  <p className="field-info">Leave blank to reuse the Index GTM ID above</p>
                </div>
                <div className="form-group">
                  <label>Conversion Label (Google Ads)</label>
                  <input
                    className="form-control"
                    placeholder="NXmaCKe7_IocEPDHyZBD"
                    value={config.tracking.conversionLabel}
                    onChange={e => handleInputChange('tracking', 'conversionLabel', e.target.value)}
                  />
                  <p className="field-info">Fires <code>gtag('event','conversion',...)</code> on thankyou page load</p>
                </div>
                {(config.tracking.thankyouGtmId || config.tracking.gtmId) && (
                  <div className="tracking-badge active">
                    ✅ GTM active on Thank You page: <strong>{config.tracking.thankyouGtmId || config.tracking.gtmId}</strong>
                    {config.tracking.conversionLabel && <span><br/>🎯 Conversion: {config.tracking.conversionLabel}</span>}
                  </div>
                )}
              </AccordionSection>

            </div>
          )}

        </div>
      </aside>

      {/* -- MAIN CANVAS -- */}
      <main className="editor-canvas">
        <header className="canvas-toolbar">
          <div className="toolbar-status">
            <div className="pulse-dot"></div> Live Preview Synced
          </div>

          <div className="device-switch">
            <button className={`device-btn ${previewMode === 'desktop' ? 'active' : ''}`} onClick={() => setPreviewMode('desktop')}>
              <Monitor size={16} /> Desktop
            </button>
            <button className={`device-btn ${previewMode === 'mobile' ? 'active' : ''}`} onClick={() => setPreviewMode('mobile')}>
              <Smartphone size={16} /> Mobile
            </button>
          </div>

          <div className="actions">
            <button className="btn-publish" onClick={downloadProject}>
              <Download size={16} /> Export Code
            </button>
          </div>
        </header>

        <div className={`preview-wrapper ${previewMode}-mode`}>
          <iframe
            ref={iframeRef}
            title="Preview"
            className={`preview-frame ${previewMode}`}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
