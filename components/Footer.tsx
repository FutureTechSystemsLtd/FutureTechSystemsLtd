export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="midnight-blue text-white" style={{ 
      background: '#2e2e2e',
      borderTop: '5px solid #a5228e',
      paddingTop: '24px',
      paddingBottom: '24px',
      // marginTop: '110px'
    }}>
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p style={{ color: '#fff', fontSize: '12px', marginTop: '15px' }}>
            &copy; {currentYear} Future Tech Systems Limited. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
