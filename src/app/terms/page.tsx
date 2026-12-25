import React from 'react';
import Link from 'next/link';
import { Header } from '@/app/components/Header';
import { Footer } from '@/app/components/Footer';

export default function TermsOfService() {
  return (
    <div className="site-page">
      <Header />
      <main>
        <div className="site-shell route-main route-main-narrow">
          <header className="route-hero">
            <p className="route-eyebrow">Legal · plain language</p>
            <h1 className="route-title route-title-compact">Terms of Service</h1>
            <p className="route-lede">
              Last updated December 24, 2026. The terms for using Binmucker&apos;s tools, writing, games,
              and links. By using the site, you agree to them.
            </p>
          </header>

          <div className="legal-body">
          <section>
            <h2>1. What this is</h2>
            <p>
              Binmucker is Conor Chepenik&apos;s personal site, operated by Binmucker LLC. Everything on it
              is free to use. Some links lead to other companies&apos; paid products.
            </p>
          </section>

          <section>
            <h2>2. The free audit</h2>
            <p>
              Audit reports are written by AI from public information and what you enter. Scores are
              estimates and details can be wrong, so check anything important before you act on it or
              spend money. A report does not guarantee better rankings or more customers.
            </p>
            <p>
              Only submit information you are allowed to share. The{' '}
              <Link href="/privacy">Privacy Policy</Link> explains what happens to it.
            </p>
          </section>

          <section>
            <h2>3. Not professional advice</h2>
            <p>
              Nothing here is financial, medical, legal, or tax advice. Bitcoin can lose value,
              including all of it. Do your own research and talk to a qualified professional before
              making big decisions. If a breathing exercise makes you feel dizzy or unwell, stop.
            </p>
          </section>

          <section>
            <h2>4. Referral links, tips, and merch</h2>
            <p>
              Some links are labeled as affiliate or referral links. If you sign up or buy through one,
              Binmucker may earn money or credit, at no extra cost to you. These are products Conor uses.
            </p>
            <p>
              Tips are optional and do not buy a product or service. They go through Strike, Ko-fi, or
              the Bitcoin network, and Bitcoin payments cannot be reversed. Merch is sold through Amaze.
              Each company&apos;s own terms apply, and we do not control their sites.
            </p>
          </section>

          <section>
            <h2>5. Who owns what</h2>
            <p>
              The writing, artwork, and Binmucker name and logo belong to Conor Chepenik or Binmucker LLC,
              unless noted otherwise. Links are always welcome. Ask before copying or republishing it.
            </p>
            <p>
              The site&apos;s source code is on{' '}
              <a href="https://github.com/Chepenik/binmuckernextjs" target="_blank" rel="noopener noreferrer">GitHub</a>{' '}
              under the MIT License.
            </p>
          </section>

          <section>
            <h2>6. Fair use of the site</h2>
            <p>
              Do not break the law with it, try to get into parts of it you should not, overload it, or
              submit false information. Bots should follow robots.txt.
            </p>
          </section>

          <section>
            <h2>7. No warranty, limited liability</h2>
            <p>
              The site is provided &quot;as is&quot; and &quot;as available&quot;, without warranties of any kind,
              express or implied. We do not promise that it will always work or be free of errors.
            </p>
            <p>
              To the fullest extent the law permits, Binmucker LLC and Conor Chepenik are not liable for
              indirect, incidental, special, consequential, or punitive damages from using the site or
              being unable to use it.
            </p>
          </section>

          <section>
            <h2>8. Law, changes, and contact</h2>
            <p>
              Florida law governs these terms, without regard to conflict of law principles. If the terms
              change, the new version and its date will be posted here, and using the site after that
              means you accept them.
            </p>
            <p>
              Questions? Email <a href="mailto:binmucker@proton.me">binmucker@proton.me</a>.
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
