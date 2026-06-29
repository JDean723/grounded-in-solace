import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Antanet Roberts, LCSW | Grounded in Solace',
  description:
    'Antanet Roberts, LCSW, is a therapist at Grounded in Solace in Chicago. Warm, motivating care for life transitions, family and relationships, identity, and stress.',
};

export default function AntanetPage() {
  return (
    <main id="main">
      {/* HERO, portrait left */}
      <section className="p-hero">
        <div className="wrap">
          <div className="p-hero-grid" style={{ gridTemplateColumns: '1.05fr 1fr' }}>
            <div className="p-portrait img-reveal reveal" style={{ maxWidth: '520px' }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ph" src="/antanet.jpg" alt="Antanet Roberts, LCSW" />
            </div>
            <div className="reveal d1">
              <a className="back" href="/#team">
                &larr; All clinicians
              </a>
              <div className="eyebrow">Therapist</div>
              <h1>
                Antanet
                <br />
                Roberts
              </h1>
              <div className="creds">LCSW</div>
              <p className="intro">
                Antanet meets you with warmth, honesty, and real momentum, helping individuals and families move from confusion to clarity.
              </p>
              <div className="cta-row">
                <button className="btn btn-primary" data-book data-who="Antanet Roberts">
                  Begin with Antanet <span className="arr">&rarr;</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT TO EXPECT, first */}
      <section className="a-expect">
        <div className="wrap">
          <div className="a-expect-grid">
            <div className="reveal">
              <span className="eyebrow">What you can expect</span>
              <h2 className="h2" style={{ marginTop: '16px' }}>
                Comfort, and a way forward.
              </h2>
            </div>
            <ul className="reveal d1">
              <li><b>01</b>A therapist who listens closely and holds space with genuine care.</li>
              <li><b>02</b>Honest, encouraging feedback, always delivered with warmth.</li>
              <li><b>03</b>Support for identity, culture, family and relationships, and life transitions.</li>
              <li><b>04</b>Practical tools for stress, trauma, and feeling overwhelmed.</li>
              <li><b>05</b>A grounded, motivating presence that helps you feel centered.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* PULL QUOTE, warm */}
      <section className="a-pull">
        <div className="wrap reveal">
          <blockquote>
            Comfort and direction are not opposites. I offer both, in the same <span className="si">breath.</span>
          </blockquote>
          <div className="by">Antanet Roberts, LCSW</div>
        </div>
      </section>

      {/* FOCUS chips */}
      <section>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '620px' }}>
            <span className="eyebrow">Areas of focus</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              Where I can help most.
            </h2>
          </div>
          <div className="chips reveal d1">
            <span>Life transitions</span>
            <span>Family and relationships</span>
            <span>Identity and culture</span>
            <span>Trauma informed care</span>
            <span>EMDR</span>
            <span>Stress and overwhelm</span>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL PATH */}
      <section style={{ background: 'var(--linen)' }}>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '620px' }}>
            <span className="eyebrow">Professional path</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              Rooted in community.
            </h2>
          </div>
          <div className="path reveal d1">
            <div className="path-item"><div className="yr">Foundation</div><h3>Alabama A&amp;M University</h3><p>Bachelor of Social Work.</p></div>
            <div className="path-item"><div className="yr">Graduate study</div><h3>Southern Adventist University</h3><p>Master of Social Work.</p></div>
            <div className="path-item"><div className="yr">2015 to 2023</div><h3>Child welfare</h3><p>Family systems, advocacy, and stabilization.</p></div>
            <div className="path-item"><div className="yr">Crisis care</div><h3>Mobile Crisis Response</h3><p>Meeting people in their most urgent moments.</p></div>
            <div className="path-item"><div className="yr">Leadership</div><h3>Community Mental Health</h3><p>Program management across Chicago.</p></div>
            <div className="path-item"><div className="yr">Trauma work</div><h3>EMDR trained</h3><p>Practicing in the field since 2015.</p></div>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section className="comm">
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '640px' }}>
            <span className="eyebrow">Community and leadership</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              A voice for collective healing.
            </h2>
          </div>
          <div className="comm-grid">
            <div className="comm-item reveal">
              <h3>President, Chicago Association of Black Social Workers</h3>
              <p>Leading a community of clinicians dedicated to seeing people fully and supporting them well.</p>
            </div>
            <div className="comm-item reveal d1">
              <h3>National and international speaking</h3>
              <p>Invited into rooms around the world to speak on community wellness and healing.</p>
            </div>
            <div className="comm-item reveal d2">
              <h3>Sister Cities delegate to Hamburg</h3>
              <p>Part of global conversations on trauma, equity, and community care.</p>
            </div>
            <div className="comm-item reveal d3">
              <h3>Family advocacy</h3>
              <p>Years of child welfare work that shaped a deep commitment to families in transition.</p>
            </div>
          </div>
        </div>
      </section>

      {/* APPROACH */}
      <section>
        <div className="wrap">
          <div className="approach-grid">
            <div className="reveal">
              <span className="eyebrow">How I work</span>
              <h2 className="h2" style={{ marginTop: '16px' }}>
                Honest, warm, and steady.
              </h2>
            </div>
            <div className="reveal d1">
              <p>
                My work is grounded in trauma informed care, cultural humility, and a strong belief in your ability to grow. I blend compassion with practical tools, and honest dialogue with steady encouragement.
              </p>
              <p>
                Together we move from confusion to clarity, at a pace that respects exactly where you are. Clients often tell me they feel both comforted and motivated, which is precisely what I hope for.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUTSIDE */}
      <section style={{ background: 'var(--linen)' }}>
        <div className="wrap">
          <div className="outside-grid">
            <div className="reveal">
              <span className="eyebrow">Outside the room</span>
              <h2 className="h2" style={{ margin: '16px 0 18px', fontSize: 'clamp(28px,3.6vw,42px)' }}>
                Full of life, on and off the clock.
              </h2>
              <p>
                Outside of sessions, you will find me with a good book or a show that makes me cry, with friends, or traveling. One of my favorite memories is connecting with the culture in Ghana. My dog Kody reminds me to slow down, and the right playlist, usually something with a beat, keeps me grounded.
              </p>
            </div>
            <div className="img-reveal reveal d1" style={{ aspectRatio: '5/4', borderRadius: '26px', overflow: 'hidden', boxShadow: '0 30px 70px -45px rgba(58,42,28,.5)' }}>
              <div className="ph">
                <span className="cap">Detail, warm and lived in</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="wrap reveal">
          <span className="eyebrow">An invitation</span>
          <h2 className="h2" style={{ marginTop: '16px' }}>
            Begin with <span className="si" style={{ color: 'var(--bronze)' }}>Antanet.</span>
          </h2>
          <p style={{ maxWidth: '42ch', margin: '0 auto 8px', color: 'var(--walnut)', fontWeight: 300, fontSize: '19px' }}>
            If you want a warm, encouraging guide who helps you feel centered, I would love to meet you.
          </p>
          <p style={{ marginTop: '26px' }}>
            <button className="btn btn-primary" data-book data-who="Antanet Roberts">
              Begin a consultation <span className="arr">&rarr;</span>
            </button>
          </p>
          <p className="switch">
            Looking for a different fit? <a href="/care-team/jenique">Meet Jenique</a>
          </p>
        </div>
      </section>
    </main>
  );
}
