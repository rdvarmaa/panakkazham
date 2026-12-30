import React from 'react';

function Contact() {
  return (
    <section id="contact" className="py-5">
      <div className="container text-center">
        <h2 className="mb-4">Get in Touch</h2>
        <p className="mb-4" style={{ maxWidth: '500px', margin: '0 auto' }}>
          Have questions or want to contribute to the family tree? Reach out to us!
        </p>
        <div className="d-flex justify-content-center align-items-center gap-3 flex-wrap">
          <a
            href="mailto:panakkazhathidam@gmail.com"
            className="d-flex align-items-center gap-2"
            style={{
              background: 'rgba(255,255,255,0.15)',
              padding: '12px 25px',
              borderRadius: '30px',
              textDecoration: 'none',
              transition: 'all 0.3s ease'
            }}
          >
            <span style={{ fontSize: '20px' }}>📧</span>
            <span>panakkazhathidam@gmail.com</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
