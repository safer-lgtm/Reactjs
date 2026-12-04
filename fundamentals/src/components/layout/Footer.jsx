import './footer.css';

export default function Footer() {

  const currentYear = new Date().getFullYear()   ;
  return (
    <footer className="site-footer">
        <strong>My App</strong>
        <p>
          It is a simple project that demonstrates the use of Reactjs components. <br />
          The project is built using Reactjs, HTML, CSS and JavaScript. <br />
        </p>
        <small>&copy; {currentYear} Learn Reactjs Fundamentals. All rights reserved.</small>
      </footer>
    );

}