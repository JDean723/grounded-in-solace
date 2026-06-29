import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Jenique Dean, PhD, LCSW, CADC | Grounded in Solace',
  description:
    'Jenique Dean, PhD, LCSW, CADC, is the founder and clinical director of Grounded in Solace in Chicago. An international psychologist, researcher, and crisis leader specializing in trauma, EMDR, addiction recovery, and identity.',
};

export default function JeniquePage() {
  return (
    <main id="main">
      {/* HERO */}
      <section className="p-hero">
        <div className="wrap">
          <div className="p-hero-grid" style={{ gridTemplateColumns: '1fr 1.15fr' }}>
            <div className="reveal">
              <a className="back" href="/#team">
                &larr; All clinicians
              </a>
              <div className="eyebrow">Founder and Clinical Director</div>
              <h1>
                Jenique
                <br />
                Dean
              </h1>
              <div className="creds">PhD, LCSW, CADC</div>
              <p className="roles">Clinician, international psychologist, researcher, educator, and crisis leader.</p>
              <p className="intro">
                Jenique brings clinical depth, cultural insight, international psychology training, and crisis leadership into the therapy room, helping clients turn complexity into clarity.
              </p>
              <div className="cta-row">
                <button className="btn btn-primary" data-book data-who="Jenique Dean">
                  Begin with Jenique <span className="arr">&rarr;</span>
                </button>
              </div>
            </div>
            <div className="p-portrait img-reveal reveal d1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="ph" src="/jenique.jpg" alt="Jenique Dean, PhD, LCSW, CADC" />
            </div>
          </div>
        </div>
      </section>

      {/* PULL QUOTE */}
      <section className="pull">
        <div className="wrap reveal">
          <blockquote>
            What feels chaotic can become <span className="si">clear.</span> That is the work, and I do not rush it.
          </blockquote>
          <div className="by">Jenique Dean, PhD, LCSW, CADC</div>
        </div>
      </section>

      {/* HOW I WORK */}
      <section>
        <div className="wrap">
          <div className="approach-grid">
            <div className="reveal">
              <span className="eyebrow">How I work</span>
              <h2 className="h2" style={{ marginTop: '16px' }}>
                Warmth, held together by structure.
              </h2>
            </div>
            <div className="reveal d1">
              <p>
                My work sits where clinical skill meets cultural context. I am trauma informed and EMDR trained, shaped by years of crisis response and by a doctorate in international psychology. I do not look at what you are carrying in isolation. I consider your identity, your history, the systems around you, and the world you move through.
              </p>
              <p>I am direct, and I am warm. We name what is hard, make sense of it together, and build tools you can actually use long after a session ends.</p>
              <ul className="mods">
                <li>Trauma informed care</li>
                <li>EMDR</li>
                <li>Crisis response</li>
                <li>Cultural responsiveness</li>
                <li>International psychology</li>
                <li>Systems thinking</li>
                <li>Identity and context</li>
                <li>A direct but warm clinical style</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* TIMELINE */}
      <section style={{ background: 'var(--linen)' }}>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '620px', marginBottom: '50px' }}>
            <span className="eyebrow">Professional journey</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              A decade of depth.
            </h2>
          </div>
          <div className="tl">
            <div className="tl-item reveal">
              <div className="yr">Academic foundation</div>
              <h3>Northern Illinois University</h3>
              <p>Bachelor of Arts in Sociology.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Graduate study</div>
              <h3>Dominican University, Master of Social Work</h3>
              <p>The clinical foundation of the work.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Since 2021</div>
              <h3>Licensed Clinical Social Worker</h3>
              <p>More than a decade across education, child welfare, and community mental health.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Certification</div>
              <h3>Certified Alcohol and Drug Counselor</h3>
              <p>Specialized training in addiction and recovery.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Doctorate</div>
              <h3>PhD in International Psychology, The Chicago School</h3>
              <p>With an emphasis in trauma.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Doctoral field work</div>
              <h3>International field work in Kuwait</h3>
              <p>Studying trauma, culture, and community in a different context.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Doctoral field work</div>
              <h3>International field work in the Philippines</h3>
              <p>Deepening culturally responsive understanding of resilience.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Dissertation research</div>
              <h3>Ghana</h3>
              <p>Colorism and its impact on job obtainment for early adult women.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Global exchange</div>
              <h3>Chicago Delegate, Tri-City ISWEP and Sister City Exchange</h3>
              <p>Hamburg, Germany.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">International teaching</div>
              <h3>Presented in Germany on Trauma-Informed Care</h3>
              <p>Teaching professionals its principles and application.</p>
            </div>
            <div className="tl-item reveal">
              <div className="yr">Leadership</div>
              <h3>Clinical Director, mobile crisis response</h3>
              <p>Director level leadership within complex behavioral health systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AREAS OF FOCUS */}
      <section>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '620px', marginBottom: '46px' }}>
            <span className="eyebrow">Areas of focus</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              Where I can help most.
            </h2>
          </div>
          <div className="focus-grid reveal d1">
            <div className="focus-cell"><div className="n">01</div><h3>Trauma and EMDR</h3></div>
            <div className="focus-cell"><div className="n">02</div><h3>Addiction and recovery</h3></div>
            <div className="focus-cell"><div className="n">03</div><h3>Identity and culture</h3></div>
            <div className="focus-cell"><div className="n">04</div><h3>Crisis and stabilization</h3></div>
            <div className="focus-cell"><div className="n">05</div><h3>Leadership and high pressure roles</h3></div>
            <div className="focus-cell"><div className="n">06</div><h3>Insight and solution focused growth</h3></div>
          </div>
        </div>
      </section>

      {/* A GLOBAL PERSPECTIVE ON HEALING */}
      <section>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '740px' }}>
            <span className="eyebrow">A global perspective on healing</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              Care shaped across cultures.
            </h2>
            <p style={{ marginTop: '22px', fontSize: '18px', color: 'var(--walnut)' }}>
              Healing does not happen outside of culture, identity, family, history, or community. My work has taken me beyond the therapy room and beyond the United States, allowing me to study, teach, and collaborate across cultures. That international perspective shapes the way I listen, the questions I ask, and the care I provide.
            </p>
          </div>
          <div className="global-grid">
            <div className="gcard reveal">
              <div className="lbl">International research</div>
              <h3>Doctoral research in Ghana</h3>
              <p>Examining colorism and its impact on job obtainment for early adult women, with attention to identity, systemic inequity, and lived experience.</p>
            </div>
            <div className="gcard reveal d1">
              <div className="lbl">International field experience</div>
              <h3>Kuwait and the Philippines</h3>
              <p>Field work that deepened my understanding of trauma, resilience, community, and culturally responsive care across different contexts.</p>
            </div>
            <div className="gcard reveal">
              <div className="lbl">International teaching</div>
              <h3>Presenting in Germany</h3>
              <p>Presented on Trauma-Informed Care, teaching professionals how its principles can shape care, communication, systems, and response.</p>
            </div>
            <div className="gcard reveal d1">
              <div className="lbl">Global exchange</div>
              <h3>Hamburg, Germany</h3>
              <p>Served as a Chicago Delegate for the Tri-City ISWEP and Sister City Exchange, participating in cross-cultural learning and professional exchange.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SELECTED LEADERSHIP */}
      <section style={{ background: 'var(--linen)' }}>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '620px' }}>
            <span className="eyebrow">Selected leadership and recognition</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              The depth behind the work.
            </h2>
          </div>
          <div className="creds-grid reveal d1">
            {[
              'PhD in International Psychology',
              'International researcher',
              'Licensed Clinical Social Worker',
              'International presenter',
              'Certified Alcohol and Drug Counselor',
              'Chicago Delegate, Tri-City ISWEP and Sister City Exchange, Hamburg, Germany',
              'EMDR trained',
              'Member, Chicago Association of Black Social Workers',
              'Clinical Director, mobile crisis and behavioral health systems',
              'Creator, the Dissertation Doula',
            ].map((c) => (
              <div className="cred" key={c}>
                <span className="dot" aria-hidden="true"></span>
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL CARE GLOBAL PERSPECTIVE */}
      <section>
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '700px' }}>
            <span className="eyebrow">Local care. Global perspective.</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              Grounded in Chicago, shaped by the world.
            </h2>
            <p style={{ marginTop: '22px', fontSize: '18px', color: 'var(--walnut)' }}>
              Chicago based therapy and leadership, shaped by global study, research, and teaching.
            </p>
          </div>
          <div className="atlas reveal d1">
            <div className="atlas-row">
              <div className="place"><span className="pin">Ghana</span>Research</div>
              <p>International psychology dissertation research on colorism and its impact on employment for early adult women.</p>
            </div>
            <div className="atlas-row">
              <div className="place"><span className="pin">Kuwait</span>Field work</div>
              <p>Exploring trauma, culture, and community context in a different part of the world.</p>
            </div>
            <div className="atlas-row">
              <div className="place"><span className="pin">Philippines</span>Field work</div>
              <p>Deepening a cultural understanding of resilience and mental health.</p>
            </div>
            <div className="atlas-row">
              <div className="place"><span className="pin">Germany</span>Exchange and teaching</div>
              <p>Chicago Delegate for the Tri-City ISWEP and Sister City Exchange in Hamburg, plus an international presentation on Trauma-Informed Care.</p>
            </div>
            <div className="atlas-row">
              <div className="place"><span className="pin">Chicago</span>Clinical leadership</div>
              <p>Clinical leadership in mobile crisis response and behavioral health systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT YOU CAN EXPECT */}
      <section className="expect">
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '680px' }}>
            <span className="eyebrow">What you can expect</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              When we work together.
            </h2>
          </div>
          <ul className="reveal d1">
            <li><span>01</span>A therapist who listens deeply and brings clarity to what feels tangled.</li>
            <li><span>02</span>A direct, nonjudgmental place to work through trauma, identity, stress, and relationships.</li>
            <li><span>03</span>Practical tools for grounding, regulation, and lasting resilience.</li>
            <li><span>04</span>Guidance that honors your story and your strengths.</li>
            <li><span>05</span>Steady direction, exactly when you need it most.</li>
          </ul>
        </div>
      </section>

      {/* WHAT I HOPE YOU LEAVE WITH */}
      <section className="leave">
        <div className="wrap">
          <div className="reveal" style={{ maxWidth: '640px' }}>
            <span className="eyebrow">What I hope you leave with</span>
            <h2 className="h2" style={{ marginTop: '16px' }}>
              More than you came in with.
            </h2>
          </div>
          <div className="leave-list reveal d1">
            <div><b>01</b>A clearer understanding of what you are carrying.</div>
            <div><b>02</b>Language for what once felt confusing.</div>
            <div><b>03</b>Tools you can actually use outside of session.</div>
            <div><b>04</b>A stronger connection to your own voice.</div>
            <div><b>05</b>The sense that your story makes more sense than you thought.</div>
          </div>
        </div>
      </section>

      {/* OUTSIDE */}
      <section>
        <div className="wrap">
          <div className="outside-grid">
            <div className="img-reveal reveal" style={{ aspectRatio: '5/4', borderRadius: '26px', overflow: 'hidden', boxShadow: '0 30px 70px -45px rgba(36,48,33,.6)' }}>
              <div className="ph linen">
                <span className="cap">Detail, warm and quiet</span>
              </div>
            </div>
            <div className="reveal d1">
              <span className="eyebrow">Outside the room</span>
              <h2 className="h2" style={{ margin: '16px 0 18px', fontSize: 'clamp(28px,3.6vw,42px)' }}>
                On living intentionally.
              </h2>
              <p>
                Outside of work, I value calm and intentional living. I travel when I can, I am always learning, and I care a great deal about family and about creating spaces that feel grounded and good to be in. The steadiness, growth, and sense of ownership I hope for my clients are the same things I work toward in my own life.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <div className="wrap reveal">
          <span className="eyebrow">An invitation</span>
          <h2 className="h2" style={{ marginTop: '16px' }}>
            Begin with <span className="si" style={{ color: 'var(--bronze)' }}>Jenique.</span>
          </h2>
          <p style={{ maxWidth: '42ch', margin: '0 auto 8px', color: 'var(--walnut)', fontWeight: 300, fontSize: '19px' }}>
            If clarity, depth, and steady direction are what you are looking for, I would be glad to meet you.
          </p>
          <p style={{ marginTop: '26px' }}>
            <button className="btn btn-primary" data-book data-who="Jenique Dean">
              Begin a consultation <span className="arr">&rarr;</span>
            </button>
          </p>
          <p className="switch">
            Looking for a different fit? <a href="/care-team/antanet">Meet Antanet</a>
          </p>
        </div>
      </section>
    </main>
  );
}
