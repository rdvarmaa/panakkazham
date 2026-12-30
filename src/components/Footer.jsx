import React from 'react';

function Footer() {
  return (
    <footer className="text-center py-4">
      <div className="container">
        <p className="mb-2" style={{ color: '#d4a853', fontWeight: '600' }}>
          Panakkazhathidam Family
        </p>
        <p className="mb-0" style={{ fontSize: '14px' }}>
          &copy; {new Date().getFullYear()} All rights reserved. | Made with ❤️ for our family
        </p>
      </div>
    </footer>
  );
}

export default Footer;
