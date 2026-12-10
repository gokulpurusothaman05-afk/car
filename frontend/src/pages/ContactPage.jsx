import "./ContactPage.css";

const DEALERSHIP_ADDRESS =
  "Coimbatore Road, BVN School Opposite, Achipatti, Pollachi - 642001";

const MAP_EMBED_URL =
  "https://maps.google.com/maps?q=Coimbatore%20Road%2C%20BVN%20School%20Opposite%2C%20Achipatti%2C%20Pollachi%20642001&t=&z=15&ie=UTF8&iwloc=&output=embed";

const MAP_LINK_URL =
  "https://www.google.com/maps/search/?api=1&query=Coimbatore+Road,+BVN+School+Opposite,+Achipatti,+Pollachi+642001";

const CONTACT_NUMBERS = [
  {
    label: "Nirmal",
    number: "+91 99525 10835",
    tel: "9952510835",
    isPrimary: true,
  },
  {
    label: "Jobi Josesph",
    number: "+91 99525 10835",
    tel: "9952510835",
    
  },
  {
    label: "Shiju",
    number: "+91 96775 94602",
    tel: "9677594602",
    isPrimary: true,
  },
  {
    label: "Rajesh",
    number: "+91 96006 12835",
    tel: "9600612835",
  },
  {
    label: "Sanju",
    number: "+91 89405 46631",
    tel: "8940546631",
  },
  {
    label: "Kishore",
    number: "+91 63828 10357",
    tel: "6382810357",
  },
];

function ContactPage() {
  const whatsappMessage = encodeURIComponent(
    "Hello Sri Suganya Cars, I would like to enquire about your cars."
  );

  return (
    <section className="contact-page">
      <div className="contact-page-container">
        <div className="contact-page-heading">
          <span>GET IN TOUCH</span>
          <h1>Contact Sri Suganya Cars</h1>
          <p>
            Visit our showroom in Pollachi or reach out to our team by phone or
            WhatsApp.
          </p>
        </div>

        <div className="contact-layout">
          {/* Contact Details & Numbers */}
          <div className="contact-info-card">
            <h2>Phone Numbers</h2>
            <p className="contact-card-subtitle">
              Tap any number below to call or chat on WhatsApp.
            </p>

            <div className="contact-numbers-list">
              {CONTACT_NUMBERS.map((item) => (
                <div
                  key={item.tel}
                  className={`contact-number-item ${
                    item.isPrimary ? "primary" : ""
                  }`}
                >
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.number}</strong>
                  </div>

                  <div className="contact-number-actions">
                    <a href={`tel:${item.tel}`} className="contact-call-btn">
                      Call
                    </a>
                    <a
                      href={`https://wa.me/91${item.tel}?text=${whatsappMessage}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-whatsapp-btn"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-divider"></div>

            <h2>Showroom Location</h2>
            <p className="contact-address">{DEALERSHIP_ADDRESS}</p>
            <p className="contact-hours">
              Open Monday – Sunday: 9:30 AM to 8:30 PM
            </p>

            <a
              href={MAP_LINK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="directions-btn"
            >
              Open in Google Maps
            </a>
          </div>

          {/* Embedded Google Map */}
          <div className="contact-map-card">
            <h2>Find Us on Map</h2>
            <p className="contact-card-subtitle">{DEALERSHIP_ADDRESS}</p>

            <div className="contact-map-wrapper">
              <iframe
                title="Sri Suganya Cars Showroom Location"
                src={MAP_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactPage;
