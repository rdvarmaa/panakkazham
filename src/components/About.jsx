import React from 'react';

function About() {
  return (
    <section id="about" className="py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <h2 className="text-center mb-4">About Panakazhathidam</h2>
            <div style={{
              background: 'white',
              padding: '35px',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.08)',
              borderLeft: '4px solid #c45c26'
            }}>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.9', marginBottom: '20px' }}>
                <strong style={{ color: '#c45c26' }}>Panakazhathidam</strong> is more than just a family name – it is a living legacy. Rooted in the lush traditions of Kerala, our lineage is a tapestry woven with love, strength, and resilience.
              </p>
              <p style={{ fontSize: '1.1rem', lineHeight: '1.9', marginBottom: '20px' }}>
                This website is a humble effort to bring our family closer – a space to remember where we came from, to celebrate who we are, and to inspire the generations to come.
              </p>
              <p style={{
                fontSize: '1.15rem',
                lineHeight: '1.9',
                marginBottom: '0',
                fontStyle: 'italic',
                color: '#5c4033',
                textAlign: 'center',
                paddingTop: '15px',
                borderTop: '1px solid #f5ebe0'
              }}>
                "Here, the past meets the present, and the spirit of togetherness lives on."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
