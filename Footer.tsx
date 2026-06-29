import Logo from './Logo';
import NewsletterForm from './NewsletterForm';

export default function Footer() {
  return (
    <footer className="site" id="contact">
      <div className="wrap">
        <div className="f-news">
          <h3>Nurture your inbox with something grounding.</h3>
          <div>
            <NewsletterForm />
          </div>
        </div>

        <div className="f-cols">
          <div>
            <Logo imgClass="f-logo" fbClass="f-logo-fb" />
            <p style={{ fontSize: '14px', color: 'var(--sand)', opacity: 0.85, maxWidth: '32ch' }}>
              A Chicago practice for the inner life, considered down to the last detail.
            </p>
            <p style={{ fontSize: '14px', color: 'var(--sand)', opacity: 0.85, marginBottom: 0 }}>
              680 N Lake Shore Dr, Suite 110
              <br />
              Chicago, IL 60611
              <br />
              <a href="tel:+13122100087">(312) 210 0087</a>
              <br />
              <a href="mailto:Hello@GroundedinSolace.com">Hello@GroundedinSolace.com</a>
            </p>
          </div>
          <div>
            <h4>Care</h4>
            <ul>
              <li><a href="/#services">Trauma and EMDR</a></li>
              <li><a href="/#services">Anxiety and stress</a></li>
              <li><a href="/#services">Life transitions</a></li>
              <li><a href="/#services">Grief and loss</a></li>
              <li><a href="/#services">Family and relationships</a></li>
            </ul>
          </div>
          <div>
            <h4>Practice</h4>
            <ul>
              <li><a href="/#team">Our care team</a></li>
              <li><a href="/care-team/jenique">Jenique Dean, PhD, LCSW, CADC</a></li>
              <li><a href="/care-team/antanet">Antanet Roberts, LCSW</a></li>
              <li><a href="/#journal">Journal</a></li>
              <li><button className="flink" data-book>Book a consultation</button></li>
            </ul>
          </div>
          <div>
            <h4>Grow with us</h4>
            <ul>
              <li><a href="/#beyond">Speaking</a></li>
              <li><a href="/#beyond">Corporate wellness</a></li>
              <li><a href="/#beyond">Consulting</a></li>
              <li><a href="/#beyond">Clinical supervision</a></li>
              <li style={{ color: 'var(--taupe)', opacity: 0.7 }}>
                Retreats, books, podcast <span className="tag">soon</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="f-bottom">
          <span>&copy; {new Date().getFullYear()} Grounded in Solace. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '20px' }}>
            <a href="#" aria-label="Instagram">Instagram</a>
            <a href="#" aria-label="LinkedIn">LinkedIn</a>
            <a href="/#contact">Privacy</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
