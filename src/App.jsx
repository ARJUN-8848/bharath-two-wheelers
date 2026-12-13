import React, { useEffect, useState } from 'react';
import BuildRoundedIcon from '@mui/icons-material/BuildRounded';
import SpeedRoundedIcon from '@mui/icons-material/SpeedRounded';
import CalendarMonthRoundedIcon from '@mui/icons-material/CalendarMonthRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import TwoWheelerRoundedIcon from '@mui/icons-material/TwoWheelerRounded';
import HandymanRoundedIcon from '@mui/icons-material/HandymanRounded';
import EngineeringRoundedIcon from '@mui/icons-material/EngineeringRounded';
import PhoneInTalkRoundedIcon from '@mui/icons-material/PhoneInTalkRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import FollowUs from "./components/FollowUs";
import ImageLightbox from "./components/ImageLightbox";
import { Carousel } from 'bootstrap';


const WHATSAPP_NUMBER = '918129343792';

function sendToWhatsApp(event, heading, fields) {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const lines = [
    'Hello Bharath Two Wheelers,',
    `I would like to ${heading.toLowerCase()}.`,
    '',
    ...fields.map(([label, key]) => `${label}: ${String(data.get(key) || 'Not provided').trim() || 'Not provided'}`),
    '',
    'Please contact me regarding this request.',
    'Thank you.'
  ];
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export default function App() {

  const [lightbox, setLightbox] = useState(null);

  // Workshop images
  const workshopImages = [
    "images/workshop6.jpg",
    "images/15.jpeg",
    "images/16.jpeg",
    "images/18.jpg"
  ];

  // Service images
  const serviceImages = [
    "images/23.jpg",
    "images/19.jpg",
    "images/21.jpg"
  ];

  // Mechanical images
  const mechanicalImages = [
    "images/14.jpeg",
    "images/20.jpg",
    "images/24.jpg"

  ];

  // Restoration images
  const restorationImages = [
    "images/25.jpg",
    "images/26.jpg",
    "images/27.jpg"
  ];

  // Customisation images
  const customImages = [
    "images/28.jpg",
    "images/29.jpg",
    "images/30.jpg",
    "images/29.jpg",
    "images/30.jpg",
    "images/29.jpg"
  ];

  // Custom workshop images
  const customWorkshopImages = [
    "images/32.jpg",
    "images/33.jpg",
    "images/34.jpg",
    "images/35.jpg",
    "images/36.jpg",
    "images/37.jpg"
  ];

  useEffect(() => {
    const input = document.getElementById('bDate');
    if (input) {
      const today = new Date();
      const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split('T')[0];
      input.min = localToday;
    }

    const revealTargets = document.querySelectorAll('main > section, .gallery-item, .lead-form, .form-aside, .values > div');
    revealTargets.forEach((element, index) => {
      element.classList.add('reveal-on-scroll');
      element.style.setProperty('--reveal-delay', `${(index % 4) * 90}ms`);
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealTargets.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  // AUTOMATIC GALLERY CAROUSELS - 2 SECONDS
  useEffect(() => {
    const carouselIds = [
      'workshopCarousel',
      'serviceCarousel',
      'mechanicalCarousel',
      'restorationCarousel',
      'customCarousel',
      'customCarousel2'
    ];

    const carouselInstances = carouselIds
      .map((id) => {
        const element = document.getElementById(id);

        if (!element) return null;

        const carousel = Carousel.getOrCreateInstance(element, {
          interval: 2000,
          ride: 'carousel',
          pause: false,
          wrap: true
        });

        carousel.cycle();

        return carousel;
      })
      .filter(Boolean);

    return () => {
      carouselInstances.forEach((carousel) => carousel.dispose());
    };
  }, []);




  const handleBookingSubmit = (event) => sendToWhatsApp(event, 'book a service', [
    ['Name', 'name'], ['Mobile number', 'phone'], ['Motorcycle model', 'model'],
    ['Registration number', 'registration'], ['Service required', 'service'],
    ['Preferred date', 'date'], ['Issue / work required', 'issue']
  ]);

  const handleEnquirySubmit = (event) => sendToWhatsApp(event, 'make an enquiry', [
    ['Name', 'name'], ['Mobile number', 'phone'], ['Motorcycle model', 'model'],
    ['Enquiry about', 'topic'], ['Question', 'message']
  ]);

  return (
    <>
      <FollowUs />

      <div className="topline">
        <div className="container d-flex justify-content-between"><span>INDEPENDENT ROYAL ENFIELD SPECIALIST WORKSHOP</span><a href="https://wa.me/918129343792" target="_blank" rel="noopener">WHATSAPP · +91 81293 43792</a></div>
      </div>
      {/*  <header class="site-header sticky-top">
    <nav class="navbar navbar-expand-lg navbar-dark container py-3">
      <a class="navbar-brand d-flex align-items-center gap-3" href="#home"><img src="images/1.PNG"
          alt="Bharath Two Wheelers logo"><span class="brand-title">BHARATH<small>TWO WHEELERS</small></span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMain"
        aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
      <div class="collapse navbar-collapse" id="navMain">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-4">
          <li class="nav-item"><a class="nav-link" href="#services">Services</a></li>
          <li class="nav-item"><a class="nav-link" href="#workshop">Workshop</a></li>
          <li class="nav-item"><a class="nav-link" href="#about">About</a></li>
          <li class="nav-item"><a class="nav-link" href="#enquiry">Enquiry</a></li>
          <li class="nav-item"><a class="nav-link nav-book" href="#booking">Book a Service <span>↗</span></a></li>
        </ul>
      </div>
    </nav>
  </header>  */}
      <header className="site-header sticky-top">
        <nav className="navbar navbar-expand-lg navbar-dark container py-3">
          {/*  BRAND LOGO  */}
          <a className="navbar-brand d-flex align-items-center gap-3" href="#home">
            <div className="brand-logo">
              <img src="images/1.PNG" alt="Bharath Two Wheelers" />
            </div>
            <span className="brand-title">
              BHARATH
              <small>TWO WHEELERS</small>
            </span>
          </a>
          {/*  MOBILE TOGGLE  */}
          <button className="navbar-toggler futuristic-toggler" type="button" data-bs-toggle={"collapse"} data-bs-target={"#navMain"} aria-label={"Toggle navigation"}>
            <span></span>
            <span></span>
            <span></span>
          </button>
          {/*  NAVIGATION  */}
          <div className="collapse navbar-collapse" id="navMain">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              <li className="nav-item">
                <a className="nav-link" href="#aboutus">ABOUT US </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#gallery">GALLERY</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about"> FIND OUR WORKSHOP</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#enquiry">Enquiry</a>
              </li>
              <li className="nav-item">
                <a className="nav-link nav-book" href="#booking">
                  <CalendarMonthRoundedIcon className="mui-button-icon" />
                  BOOK A SERVICE
                  <ArrowOutwardRoundedIcon className="mui-button-icon" />
                </a>
              </li>
            </ul>
          </div>
        </nav>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-shade"></div>
          <div className="container hero-content">
            <div className="hero-copy">
              <div className="eyebrow"><i></i> FOR THE LOVE OF THE RIDE</div>
              <h1>THE SPIRIT OF<br /><em>THE BULLET.</em></h1>
              <p className="hero-lead">Precision care. Timeless machines. Every ride deserves craftsmanship that goes beyond the
                ordinary.</p>
              <div className="d-flex flex-wrap gap-3 mt-4"><a className="btn btn-gold" href="#booking">BOOK YOUR SERVICE <ArrowOutwardRoundedIcon className="mui-button-icon" /></a><a className="btn btn-outline-light-custom" href="#gallery">EXPLORE OUR SERVICES</a></div>
              <div className="hero-note"><span className="note-line"></span> BHARATH TWO WHEELERS <span className="note-sep">/</span>
                BUILT AROUND YOUR RIDE</div>
            </div>
            <div className="hero-vertical">BUILT ON HERITAGE · DRIVEN BY PASSION</div>
          </div>
          <div className="hero-bottom container"><span>01 — CRAFTSMANSHIP</span><span>02 — PERFORMANCE</span><span>03 —
            TRUST</span></div>
          <div className="hero-stamp">
            <img src="images/1.PNG" alt="Bharath Two Wheelers Logo" className="hero-company-logo" />
          </div>
        </section>
        <section className="intro-strip">
          <div className="container row g-4 align-items-center">
            <div className="col-lg-7"><span className="eyebrow dark">YOUR MOTORCYCLE. OUR CRAFT.</span>
              <h2>KEEP THE LEGEND<br /><em>ON THE ROAD.</em></h2>
            </div>
            <div className="col-lg-5">
              <p>From routine maintenance to complex mechanical work, we help keep your Royal Enfield ready for every
                journey. Talk to our team and tell us what your machine needs.</p><a className="text-link" href="#enquiry">TALK
                  TO THE WORKSHOP <span>↗</span></a>
            </div>
          </div>
        </section>
        <section className="workshop-techbar" aria-label="Workshop highlights">
          <div className="container techbar-grid">
            <div><TwoWheelerRoundedIcon /><span><b>BUILT FOR EVERY RIDE</b><small>Two-wheeler specialists</small></span></div>
            <div><BuildRoundedIcon /><span><b>PRECISION SERVICE</b><small>Care in every detail</small></span></div>
            <div><SpeedRoundedIcon /><span><b>PERFORMANCE FIRST</b><small>Ride-ready workmanship</small></span></div>
            <div><CheckCircleRoundedIcon /><span><b>HONEST WORK</b><small>Clear communication</small></span></div>
          </div>
        </section>
        <section className="section services" id="aboutus">
          <div className="container">
            <div className="row align-items-center g-5">
              {/*  LEFT: MOTORCYCLE IMAGE CAROUSEL  */}
              <div className="col-lg-5">
                <div id="bikeCarousel" className="carousel slide bike-carousel" data-bs-ride={"carousel"} data-bs-interval={"3500"}>
                  <div className="carousel-indicators">
                    <button type="button" data-bs-target={"#bikeCarousel"} data-bs-slide-to={"0"} className="active" aria-current={"true"} aria-label={"Slide 1"}></button>
                    <button type="button" data-bs-target={"#bikeCarousel"} data-bs-slide-to={"1"} aria-label={"Slide 2"}></button>
                    <button type="button" data-bs-target={"#bikeCarousel"} data-bs-slide-to={"2"} aria-label={"Slide 3"}></button>
                    <button type="button" data-bs-target={"#bikeCarousel"} data-bs-slide-to={"3"} aria-label={"Slide 4"}></button>
                    <button type="button" data-bs-target={"#bikeCarousel"} data-bs-slide-to={"4"} aria-label={"Slide 5"}></button>
                  </div>
                  <div className="carousel-inner">
                    <div className="carousel-item active">
                      <img src="images/27.jpg" className="d-block w-100" alt="Royal Enfield Motorcycle" />
                      <div className="carousel-caption">
                        <h5>BUILT WITH PASSION</h5>
                        <p>Every ride deserves perfection.</p>
                      </div>
                    </div>
                    <div className="carousel-item">
                      <img src="images/6.jpg" className="d-block w-100" alt="Motorcycle Workshop" />
                      <div className="carousel-caption">
                        <h5>ENGINEERED WITH CARE</h5>
                        <p>Precision in every detail.</p>
                      </div>
                    </div>
                    <div className="carousel-item">
                      <img src="images/7.webp" className="d-block w-100" alt="Royal Enfield Restoration" />
                      <div className="carousel-caption">
                        <h5>LEGACY NEVER ENDS</h5>
                        <p>Keeping the spirit of Enfield alive.</p>
                      </div>
                    </div>
                    <div className="carousel-item">
                      <img src="images/8.webp" className="d-block w-100" alt="Royal Enfield Restoration" />
                      <div className="carousel-caption">
                        <h5>LEGACY NEVER ENDS</h5>
                        <p>Keeping the spirit of Enfield alive.</p>
                      </div>
                    </div>
                    <div className="carousel-item">
                      <img src="images/2.jpg" className="d-block w-100" alt="Royal Enfield Restoration" />
                      <div className="carousel-caption">
                        <h5>LEGACY NEVER ENDS</h5>
                        <p>Keeping the spirit of Enfield alive.</p>
                      </div>
                    </div>
                  </div>
                  {/*  PREVIOUS BUTTON  */}
                  <button className="carousel-control-prev" type="button" data-bs-target={"#bikeCarousel"} data-bs-slide={"prev"}>
                    <span className="carousel-control-prev-icon"></span>
                  </button>
                  {/*  NEXT BUTTON  */}
                  <button className="carousel-control-next" type="button" data-bs-target={"#bikeCarousel"} data-bs-slide={"next"}>
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>
              </div>
              {/*  RIGHT: EXISTING ABOUT CONTENT  */}
              <div className="col-lg-7 about-copy">
                <div className="eyebrow"><i></i> ABOUT US</div>
                <h2>MORE THAN A WORKSHOP.<br />
                  <em>A PLACE FOR ENFIELD PEOPLE.</em>
                </h2>
                <p>
                  At Bharath Two Wheelers, we believe a motorcycle deserves more
                  than a quick fix. Whether it needs routine attention, a difficult
                  repair or a thoughtful restoration, our focus is careful
                  workmanship and clear communication.
                </p>
                <p>
                  We are an independent workshop with a passion for Royal Enfield
                  motorcycles. Get in touch to discuss your bike and the work you
                  have in mind.
                </p>
                <div className="values">
                  <div><b>CRAFT</b><small>Attention to detail</small></div>
                  <div><b>TRUST</b><small>Clear communication</small></div>
                  <div><b>LEGACY</b><small>Respect for every ride</small></div>
                </div>
              </div>
            </div>
          </div>
        </section>



        <section className="work-gallery section-pad" id="gallery">
          <div className="container">
            <div className="section-head">
              <h2>Where machines <em> come alive.</em></h2>
            </div>

            <div className="gallery-grid">

              {/* 01 - WORKSHOP CAROUSEL */}
              <div className="gallery-item gallery-large workshop-carousel">
                <div id="workshopCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="2000">
                  <div className="carousel-inner">

                    {workshopImages.map((img, index) => (
                      <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={img}>
                        <img
                          src={img}
                          className="d-block w-100"
                          alt={`Workshop Image ${index + 1}`}
                          onClick={() => setLightbox({ images: workshopImages, index })}
                          style={{ cursor: "zoom-in" }}
                        />
                      </div>
                    ))}

                  </div>

                  <button className="carousel-control-prev" type="button"
                    data-bs-target="#workshopCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button className="carousel-control-next" type="button"
                    data-bs-target="#workshopCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="gallery-overlay">
                  <span>01 / BHARATH TWO WHEELERS WORKSHOP</span>
                  <h3>Our Bharath Two Wheelers Workshop</h3>
                </div>
              </div>


              {/* 02 - SERVICE CAROUSEL */}
              <div className="gallery-item service-carousel">
                <div id="serviceCarousel" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-inner">

                    {serviceImages.map((img, index) => (
                      <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={img}>
                        <img
                          src={img}
                          alt={`Service ${index + 1}`}
                          onClick={() => setLightbox({ images: serviceImages, index })}
                          style={{ cursor: "zoom-in" }}
                        />
                      </div>
                    ))}

                  </div>

                  <button className="carousel-control-prev" type="button"
                    data-bs-target="#serviceCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button className="carousel-control-next" type="button"
                    data-bs-target="#serviceCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="gallery-overlay">
                  <span>02 / SERVICE</span>
                  <h3>Precision Service</h3>
                </div>
              </div>


              {/* 03 - MECHANICAL CAROUSEL */}
              <div className="gallery-item">
                <div id="mechanicalCarousel" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-inner">

                    {mechanicalImages.map((img, index) => (
                      <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={img}>
                        <img
                          src={img}
                          alt={`Mechanical ${index + 1}`}
                          onClick={() => setLightbox({ images: mechanicalImages, index })}
                          style={{ cursor: "zoom-in" }}
                        />
                      </div>
                    ))}

                  </div>

                  <button className="carousel-control-prev" type="button"
                    data-bs-target="#mechanicalCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button className="carousel-control-next" type="button"
                    data-bs-target="#mechanicalCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="gallery-overlay">
                  <span>03 / MECHANICAL</span>
                  <h3>Engine &amp; Repairs</h3>
                </div>
              </div>


              {/* 04 - RESTORATION CAROUSEL */}
              <div className="gallery-item">
                <div id="restorationCarousel" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-inner">

                    {restorationImages.map((img, index) => (
                      <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={img}>
                        <img
                          src={img}
                          alt={`Restoration ${index + 1}`}
                          onClick={() => setLightbox({ images: restorationImages, index })}
                          style={{ cursor: "zoom-in" }}
                        />
                      </div>
                    ))}

                  </div>

                  <button className="carousel-control-prev" type="button"
                    data-bs-target="#restorationCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button className="carousel-control-next" type="button"
                    data-bs-target="#restorationCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="gallery-overlay">
                  <span>04 / RESTORATION</span>
                  <h3>Built with Craft</h3>
                </div>
              </div>


              {/* 05 - CUSTOMISATION CAROUSEL */}
              <div className="gallery-item">
                <div id="customCarousel" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-inner">

                    {customImages.map((img, index) => (
                      <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={img}>
                        <img
                          src={img}
                          alt={`Custom ${index + 1}`}
                          onClick={() => setLightbox({ images: customImages, index })}
                          style={{ cursor: "zoom-in" }}
                        />
                      </div>
                    ))}

                  </div>

                  <button className="carousel-control-prev" type="button"
                    data-bs-target="#customCarousel" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button className="carousel-control-next" type="button"
                    data-bs-target="#customCarousel" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="gallery-overlay">
                  <span>05 / CUSTOM</span>
                  <h3>Custom Creations</h3>
                </div>
              </div>


              {/* 06 - CUSTOM WORKSHOP CAROUSEL */}
              <div className="gallery-item">
                <div id="customCarousel2" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-inner">

                    {customWorkshopImages.map((img, index) => (
                      <div className={`carousel-item ${index === 0 ? "active" : ""}`} key={img}>
                        <img
                          src={img}
                          alt={`Custom Workshop ${index + 1}`}
                          onClick={() => setLightbox({ images: customWorkshopImages, index })}
                          style={{ cursor: "zoom-in" }}
                        />
                      </div>
                    ))}

                  </div>

                  <button className="carousel-control-prev" type="button"
                    data-bs-target="#customCarousel2" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                  </button>

                  <button className="carousel-control-next" type="button"
                    data-bs-target="#customCarousel2" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                  </button>
                </div>

                <div className="gallery-overlay">
                  <span>06 / CUSTOM</span>
                  <h3>Custom Build</h3>
                </div>
              </div>

            </div>
          </div>
        </section>



        <section className="about-section section" id="about">
          <div className="container">
            <div className="row align-items-center g-5">
              {/*  LEFT: GOOGLE MAP  */}
              <div className="col-lg-5">
                <div className="about-map">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3616.6589857380222!2d77.0940476!3d8.553011899999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b05b7001768d4c1%3A0x2e55e2764b18a4d!2sBharath%20Two%20Wheelers!5e1!3m2!1sen!2sin!4v1797061501851!5m2!1sen!2sin" width="600" height="450" style={{ border: "0" }} allowFullScreen={true} loading="lazy" referrerPolicy="strict-origin-when-cross-origin">
                  </iframe>
                </div>
              </div>
              {/*  RIGHT: ABOUT CONTENT  */}

              <div className="col-lg-7 about-copy">

                <div className="eyebrow">
                  <i></i> FIND OUR WORKSHOP
                </div>

                <h2>
                  VISIT <em>BHARATH TWO WHEELERS.</em>
                  <br />
                  YOUR RIDE IS IN GOOD HANDS.
                </h2>

                <p>
                  Looking for a trusted place to service, repair or restore your
                  Royal Enfield? Visit Bharath Two Wheelers and let us take care
                  of your motorcycle with attention and craftsmanship.
                </p>

                <p>
                  Our workshop is located at Pezhummoodu, Kerala – 695574.
                  Use the Google Map to view our location and get directions
                  to reach us.
                </p>

                <div className="values">
                  <div>
                    <b>LOCATION</b>
                    <small>Pezhummoodu, Kerala</small>
                  </div>

                  <div>
                    <b>SPECIALITY</b>
                    <small>Royal Enfield Workshop</small>
                  </div>

                  <div>
                    <b>CONTACT</b>
                    <small>+91 81293 43792</small>
                  </div>
                </div>

                <div className="d-flex flex-wrap gap-3 mt-4">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Bharath+Two+Wheelers+Pezhummoodu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold"
                  >
                    GET DIRECTIONS ↗
                  </a>

                  <a
                    href="https://wa.me/918129343792"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light-custom"
                  >
                    CONTACT WORKSHOP
                  </a>
                </div>

              </div>

            </div>
          </div>
        </section>
        {/*  <section class="about-section section" id="about">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-5">
            <div class="about-art"><span class="art-top">BHARATH / TWO WHEELERS</span>
              <div class="art-mark">B<span>.</span></div><span class="art-bottom">THE WORKSHOP SPIRIT</span>
            </div>
          </div>
          <div class="col-lg-7 about-copy">
            <div class="eyebrow"><i></i> OUR APPROACH</div>
            <h2>MORE THAN A WORKSHOP.<br><em>A PLACE FOR ENFIELD PEOPLE.</em></h2>
            <p>At Bharath Two Wheelers, we believe a motorcycle deserves more than a quick fix. Whether it needs routine
              attention, a difficult repair or a thoughtful restoration, our focus is careful workmanship and clear
              communication.</p>
            <p>We are an independent workshop with a passion for Royal Enfield motorcycles. Get in touch to discuss your
              bike and the work you have in mind.</p>
            <div class="values">
              <div><b>CRAFT</b><small>Attention to detail</small></div>
              <div><b>TRUST</b><small>Clear communication</small></div>
              <div><b>LEGACY</b><small>Respect for every ride</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>  */}
        <section className="booking-section section" id="booking">
          <div className="container">
            <div className="form-layout">
              <div className="form-intro">
                <div className="eyebrow"><i></i> SERVICE APPOINTMENT</div>
                <h2>BOOK YOUR<br /><em>WORKSHOP VISIT.</em></h2>
                <p>Share your motorcycle and service details. Your booking request will be prepared in WhatsApp for our
                  team.</p>
                <div className="form-aside"><span>01</span>
                  <div><b>Tell us about your ride</b><small>Bike model, registration and service need.</small></div>
                </div>
                <div className="form-aside"><span>02</span>
                  <div><b>Choose your preferred date</b><small>We will confirm availability with you.</small></div>
                </div>
                <div className="form-aside"><span>03</span>
                  <div><b>Send your request on WhatsApp</b><small>Review the message and press Send.</small></div>
                </div>
              </div>
              <form className="lead-form" id="bookingForm" onSubmit={handleBookingSubmit}>
                <div className="form-title"><span>BOOKING FORM</span><small>ALL FIELDS MARKED * ARE REQUIRED</small></div>
                <div className="row g-3">
                  <div className="col-md-6"><label htmlFor="bName">Your name *</label><input id="bName" name="name" required={true} placeholder="Enter your full name" /></div>
                  <div className="col-md-6"><label htmlFor="bPhone">Mobile number *</label><input id="bPhone" name="phone" type="tel" inputMode="tel" pattern="[0-9+() -]{8,16}" required={true} placeholder="Your contact number" />
                  </div>
                  <div className="col-md-6"><label htmlFor="bModel">Motorcycle model *</label><select id="bModel" name="model" required={true}>
                    <option value="">Select your motorcycle</option>
                    <option>Bullet 350</option>
                    <option>Classic 350</option>
                    <option>Classic 500</option>
                    <option>Meteor 350</option>
                    <option>Hunter 350</option>
                    <option>Himalayan</option>
                    <option>Continental GT</option>
                    <option>Interceptor 650</option>
                    <option>Other Royal Enfield</option>
                    <option>Other motorcycle</option>
                  </select></div>
                  <div className="col-md-6"><label htmlFor="bReg">Registration number</label><input id="bReg" name="registration" placeholder="e.g. KL 00 AB 1234" /></div>
                  <div className="col-md-6"><label htmlFor="bService">Service required *</label><select id="bService" name="service" required={true}>
                    <option value="">Choose a service</option>
                    <option>General Service</option>
                    <option>Engine & Mechanical Repair</option>
                    <option>Restoration</option>
                    <option>Customisation</option>
                    <option>Electrical Work</option>
                    <option>Parts & Accessories</option>
                    <option>Other / Need diagnosis</option>
                  </select></div>
                  <div className="col-md-6"><label htmlFor="bDate">Preferred date *</label><input id="bDate" name="date" type="date" required={true} /></div>
                  <div className="col-12"><label htmlFor="bIssue">Describe the issue / work required</label><textarea id="bIssue" name="issue" rows="3" placeholder="Tell us briefly what your motorcycle needs..."></textarea></div>
                  <div className="col-12"><button className="btn btn-gold w-100" type="submit"><WhatsAppIcon className="mui-button-icon" /> SEND BOOKING REQUEST ON WHATSAPP <ArrowOutwardRoundedIcon className="mui-button-icon" /></button>
                    <p className="form-privacy">Your details will be included in a WhatsApp message to Bharath Two Wheelers.</p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
        <section className="enquiry-section section" id="enquiry">
          <div className="container">
            <div className="enquiry-layout">
              <div>
                <div className="eyebrow"><i></i> HAVE A QUESTION?</div>
                <h2>LET'S TALK<br /><em>ABOUT YOUR RIDE.</em></h2>
                <p>Not ready to book? Send us an enquiry about services, repairs, restoration, parts or anything else
                  related to your motorcycle.</p>
                <div className="contact-chip"><span>WHATSAPP</span><b>+91 81293 43792</b></div>
              </div>
              <form className="lead-form enquiry-form" id="enquiryForm" onSubmit={handleEnquirySubmit}>
                <div className="form-title"><span>ENQUIRY FORM</span><small>WE'RE HERE TO HELP</small></div>
                <div className="row g-3">
                  <div className="col-md-6"><label htmlFor="eName">Your name *</label><input id="eName" name="name" required={true} placeholder="Enter your name" /></div>
                  <div className="col-md-6"><label htmlFor="ePhone">Mobile number *</label><input id="ePhone" name="phone" type="tel" inputMode="tel" pattern="[0-9+() -]{8,16}" required={true} placeholder="Your contact number" />
                  </div>
                  <div className="col-md-6"><label htmlFor="eModel">Motorcycle model</label><input id="eModel" name="model" placeholder="e.g. Royal Enfield Bullet 350" /></div>
                  <div className="col-md-6"><label htmlFor="eTopic">Enquiry about *</label><select id="eTopic" name="topic" required={true}>
                    <option value="">Choose a topic</option>
                    <option>Service & Maintenance</option>
                    <option>Repair / Diagnosis</option>
                    <option>Restoration</option>
                    <option>Customisation</option>
                    <option>Parts & Accessories</option>
                    <option>Price / Service Estimate</option>
                    <option>Other</option>
                  </select></div>
                  <div className="col-12"><label htmlFor="eMessage">Your question *</label><textarea id="eMessage" name="message" rows="4" required={true} placeholder="Write your enquiry here..."></textarea></div>
                  <div className="col-12"><button className="btn btn-gold w-100" type="submit"><WhatsAppIcon className="mui-button-icon" /> SEND ENQUIRY ON WHATSAPP <ArrowOutwardRoundedIcon className="mui-button-icon" /></button>
                    <p className="form-privacy">WhatsApp will open with your enquiry ready to send.</p>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
        <section className="final-cta">
          <div className="container"><span className="eyebrow">THE ROAD IS CALLING</span>
            <h2>LET'S KEEP YOUR<br /><em>LEGEND MOVING.</em></h2><a href="#booking" className="btn btn-gold">BOOK YOUR SERVICE
              ↗</a>
          </div>
        </section>
      </main>
      <footer className="footer">
        <div className="container">
          <div className="footer-main"><a className="footer-brand" href="#home">BHARATH <span>TWO WHEELERS</span></a>
            <p>Independent Royal Enfield specialist workshop.<br />Care for every ride. Respect for every detail.</p>
            <div><small>CALL / WHATSAPP</small><a href="https://wa.me/918129343792" target="_blank" rel="noopener">+91 81293
              43792</a></div>
          </div>
          <div className="footer-bottom"><span>© <span id="year">{new Date().getFullYear()}</span> BHARATH TWO WHEELERS. ALL RIGHTS RESERVED.</span><a href="#home">BACK TO TOP ↑</a></div>
        </div>
      </footer>
      <a className="floating-wa" href="https://wa.me/918129343792?text=Hello%20Bharath%20Two%20Wheelers%2C%20I%20would%20like%20to%20know%20more." target="_blank" rel="noopener" aria-label={"Chat on WhatsApp"}><WhatsAppIcon /></a>

      {lightbox && (
        <ImageLightbox
          images={lightbox.images}
          activeIndex={lightbox.index}
          onClose={() => setLightbox(null)}
        />
      )}




    </>
  );
}
