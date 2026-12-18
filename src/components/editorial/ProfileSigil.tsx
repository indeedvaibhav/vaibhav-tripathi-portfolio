import { portfolio } from '@/data/portfolio';
import artwork from './profileSigilArtwork.html?raw';
import './ProfileSigil.css';

const escapeHTML = (value: string) => value.replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char] ?? char);

export function ProfileSigil() {
  const links = portfolio.social.map((item) => `<a href="${escapeHTML(item.url)}" target="_blank" rel="noreferrer">✦ ${escapeHTML(item.name)} ✦</a>`).join('<span>·</span>');
  const html = artwork.replace(/<div class="ren-links">[\s\S]*$/, '') +
    `<div class="ren-links">${links}</div>` +
    `<div class="ren-box"><div class="ren-testo"><center><br>~ ${escapeHTML(portfolio.name)} ~<br><j4>${escapeHTML(portfolio.role)} · ${escapeHTML(portfolio.location)}</j4><br><br><j13>ABOUT</j13><br><br></center>${escapeHTML(portfolio.bio)}<br><br><center>~ JAVA · BACKEND · APPLIED AI ~</center></div></div></div>`;
  const inlineStyle = `--ren-image-1:url(&quot;/images/profile/purpose-of-life-note.png&quot;);--ren-image-2:url(&quot;${escapeHTML(portfolio.profileImage)}&quot;)`;
  return <div className="ren-fit" aria-label={`${portfolio.name} profile artwork`} dangerouslySetInnerHTML={{ __html: html.replace('<div class="ren">', `<div class="ren" style="${inlineStyle}">`) }} />;
}
