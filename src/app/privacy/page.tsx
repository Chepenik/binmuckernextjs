import React from 'react';
import Link from 'next/link';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';

export default function PrivacyPolicy() {
  return (
    <div className="site-page">
      <Header />
      <main>
        <div className="site-shell route-main route-main-narrow">
          <header className="route-hero">
            <p className="route-eyebrow">Legal · plain language</p>
            <h1 className="route-title route-title-compact">Privacy Policy</h1>
            <p className="route-lede">
              Last updated December 24, 2026. The short version: no accounts, no ads, and nothing
              you share is sold. The free audit is the only place this site asks you for information.
            </p>
          </header>

          <div className="legal-body">
          <section>
            <h2>1. The free audit</h2>
            <p>
              When you run an <Link href="/audit">audit</Link>, you send a business name, city, and
              business type, plus a website and notes if you add them. Please leave out anything confidential.
            </p>
            <p>To write your report, the site:</p>
            <ul>
              <li>Visits the website you entered and tests it with Google PageSpeed Insights.</li>
              <li>Looks up the business name and city on Google Places.</li>
              <li>Sends the business details and those results to an AI model through Vercel&apos;s AI Gateway. The model comes from OpenAI, with Google and Anthropic as backups.</li>
            </ul>
            <p>
              Unlocking the full report asks for your email, and you can skip that step. If you share
              your email, Conor may use it to send occasional updates about local visibility. Email{' '}
              <a href="mailto:binmucker@proton.me">binmucker@proton.me</a> to opt out.
            </p>
          </section>

          <section>
            <h2>2. What gets recorded</h2>
            <p>
              Audit details, your score, your IP address, and your email if you gave one are written to
              the site&apos;s server logs. Vercel, which hosts the site, keeps those logs for a limited time.
              Your IP address is also used to limit how many audits one visitor can run.
            </p>
            <p>
              The audit can also save this to a database run by Upstash. An email saved there is deleted
              after 90 days. A saved audit request has no automatic deletion date.
            </p>
          </section>

          <section>
            <h2>3. Analytics</h2>
            <p>
              Vercel Web Analytics counts visits: the page, the site that linked to it, country, device
              type, and browser. It does not use cookies.
            </p>
          </section>

          <section>
            <h2>4. Cookies and browser storage</h2>
            <p>
              Binmucker does not set cookies. A few features remember things in your browser, and
              none of it is sent to the site:
            </p>
            <ul>
              <li>Daily Desk: today&apos;s checked habits and your private idea note.</li>
              <li>Breathe Better: whether you have seen the introduction.</li>
              <li>Space Invaders: your high score and achievements.</li>
            </ul>
            <p>Clearing this site&apos;s data in your browser removes all of it.</p>
          </section>

          <section>
            <h2>5. Other companies you may reach from here</h2>
            <ul>
              <li><strong>Medium</strong> hosts the photos in the daily posts. Opening a post with a photo loads it from Medium, which can see your IP address and may set its own cookie.</li>
              <li><strong>YouTube</strong> plays the videos. It sees your visit when you play or open one.</li>
              <li><strong>Strike</strong> and <strong>Ko-fi</strong> handle tips, and <strong>Amaze</strong> runs the merch shop. This site never sees your card or wallet details.</li>
              <li><strong>Venice AI, Gemini, CrowdHealth, and Hostinger</strong> links include a referral code, so those companies know the visit came from here.</li>
            </ul>
            <p>
              Each company follows its own privacy policy. Bitcoin payments sent on-chain are
              permanently public on the blockchain.
            </p>
          </section>

          <section>
            <h2>6. Children</h2>
            <p>
              This site is not directed at children under 13, and we do not knowingly collect their
              information. If you believe a child has sent us something, email us and we will remove it.
            </p>
          </section>

          <section>
            <h2>7. Questions, changes, and deletion</h2>
            <p>
              To ask about or delete something you sent through the audit, email{' '}
              <a href="mailto:binmucker@proton.me">binmucker@proton.me</a>. If this policy changes, the
              new version and its date will be posted here.
            </p>
            <p>Binmucker LLC &middot; Florida</p>
          </section>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
