import "../styles/Footer.css"; // Import CSS

function Footer() {
  return (
    <footer className="footer">
      <p>&copy; {new Date().getFullYear()} Patient Adherence Dashboard. All rights reserved.</p>
      <p>Created with ❤️ using React & Flask</p>
    </footer>
  );
}

export default Footer;
