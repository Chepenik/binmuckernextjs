import React from 'react';
import Link from 'next/link';

const groups = [
  {
    title: 'Watch & read',
    links: [
      { label: 'Podcast', href: '/podcast' },
      { label: 'Writing', href: '/blog' },
      { label: "Chep's Blog", href: 'https://chepsblog.com' },
      { label: 'Medium', href: 'https://medium.com/@chepenikconor' },
      { label: 'RSS', href: '/rss.xml' },
    ],
  },
  {
    title: 'Play & use',
    links: [
      { label: 'RyRacer', href: 'https://ryracer.com' },
      { label: 'Fortune Sats', href: 'https://fortunesats.com' },
      { label: 'GuitarGui', href: 'https://guitargui.com' },
      { label: 'Breathe Better', href: '/breathe' },
      { label: 'Free audit', href: '/audit' },
    ],
  },
  {
    title: 'Binmucker',
    links: [
      { label: 'About Conor', href: '/about' },
      { label: 'Daily desk', href: '/#desk' },
      { label: 'My stack', href: '/stack' },
      { label: 'Merch', href: 'https://app.amazecommerce.com/shop/chep' },
      { label: 'Contact', href: 'mailto:binmucker@proton.me' },
    ],
  },
];

function FooterLink({ label, href }: { label: string; href: string }) {
  if (href.startsWith('http')) {
    return <a href={href} target="_blank" rel="noopener">{label}</a>;
  }
  // The feed and email are not pages the router can open.
  if (href.startsWith('mailto:') || href.endsWith('.xml')) return <a href={href}>{label}</a>;
  return <Link href={href} prefetch={false}>{label}</Link>;
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-brand">
          <strong>Binmucker</strong>
          <p>Small useful things, shipped in public by Conor Chepenik.</p>
          <a href="mailto:binmucker@proton.me">binmucker@proton.me</a>
        </div>
        <nav aria-label="Footer navigation">
          {groups.map((group) => (
            <div key={group.title}>
              <h2>{group.title}</h2>
              <ul>
                {group.links.map((link) => <li key={link.href}><FooterLink {...link} /></li>)}
              </ul>
            </div>
          ))}
        </nav>
        <div className="site-footer-legal">
          <p>© {new Date().getFullYear()} Binmucker LLC</p>
          <Link href="/privacy" prefetch={false}>Privacy</Link>
          <Link href="/terms" prefetch={false}>Terms</Link>
        </div>
      </div>
    </footer>
  );
}
