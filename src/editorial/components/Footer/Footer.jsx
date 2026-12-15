import './Footer.css'

const YEAR = new Date().getFullYear()

// The last strip of the page.
export default function Footer() {
  return (
    <footer className="ed-footer">
      <div className="ed-wrap ed-footer-inner">
        <p className="ed-footer-name">Padma Aangmu Lama</p>
        <p className="ed-label">© {YEAR} · Portfolio</p>
        <div className="ed-footer-links">
          <a href="#home" className="ed-label">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  )
}
