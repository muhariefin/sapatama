import {
  BookOpenCheck,
  Code2,
  ExternalLink,
  HeartHandshake,
  Info,
  ShieldCheck,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { Locale } from '../../types/game';
import { UI_STRINGS } from '../../data/uiStrings';

interface AboutModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function AboutModal({ open, locale, onClose }: AboutModalProps) {
  if (!open) return null;

  const isId = locale === 'id';
  const t = UI_STRINGS[locale];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel about-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t.aboutTitle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Info size={18} style={{ color: 'var(--apple-accent)' }} />
            <h3 className="modal-title">{t.aboutTitle}</h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label={t.close}
          >
            <X size={16} />
          </button>
        </div>

        {/* Apple-style App Identity Hero */}
        <div className="about-hero">
          <div className="about-app-icon" aria-hidden="true">
            <ShieldCheck size={26} />
          </div>
          <div className="about-hero-copy">
            <div className="about-app-name">SAPATAMA</div>
            <div className="about-app-sub">
              {isId
                ? 'Simulasi Interaktif 5 Hari MPLS Ramah (SMP & SMA) • v1.0'
                : 'Interactive 5-Day Friendly MPLS Simulation (SMP & SMA) • v1.0'}
            </div>
            <div className="about-pill-strip">
              <span className="about-mini-pill">
                {isId ? '12 Jalur Minat SMP & SMA' : '12 SMP & SMA Tracks'}
              </span>
              <span className="about-mini-pill">
                {isId ? '5 Wilayah (3T–Kota Besar)' : '5 Regions (3T–Metro)'}
              </span>
              <span className="about-mini-pill">
                {isId ? '7 KAIH & 8 Dimensi Profil Lulusan' : '7 Habits & 8 Profile Dimensions'}
              </span>
            </div>
          </div>
        </div>

        {/* 2-Column Zero-Scroll Apple Landscape Bento Body */}
        <div className="about-bento-grid">
          <div className="about-col">
            <div className="about-section-label">
              <BookOpenCheck size={13} />
              <span>{isId ? 'Maksud & Tujuan' : 'Purpose & Goals'}</span>
            </div>
            <div className="apple-settings-group about-card-body about-stretch-card">
              <p className="about-lead-text">
                {isId
                  ? 'Sapatama membantu murid baru SMP & SMA mengenal sekolah secara berkesadaran, bermakna, dan menggembirakan lewat simulasi 5 hari MPLS Ramah bebas kekerasan.'
                  : 'Sapatama helps incoming SMP & SMA students experience mindful, meaningful, and joyful 5-day Friendly MPLS orientation free from hazing.'}
              </p>
              <ul className="about-bullet-list">
                <li>
                  <Sparkles size={13} className="about-bullet-icon" />
                  <span>
                    {isId
                      ? 'Selaras Permendikdasmen No. 12/2026 tentang MPLS Ramah, Permendikbudristek No. 46/2023 (PPKSP/TPPK), & UU No. 35/2014 tentang Perlindungan Anak.'
                      : 'Aligned with Permendikdasmen No. 12/2026 on Friendly MPLS, Permendikbudristek No. 46/2023 (PPKSP/TPPK), & Child Protection Law No. 35/2014.'}
                  </span>
                </li>
                <li>
                  <Sparkles size={13} className="about-bullet-icon" />
                  <span>
                    {isId
                      ? 'Menanamkan 7 Kebiasaan Anak Indonesia Hebat (7 KAIH), Budaya 5S, etika bermedia sosial, serta kewaspadaan terhadap judi online & NAPZA di 5 kondisi wilayah.'
                      : 'Builds the 7 Habits of Great Indonesian Youth, 5S courtesy, digital safety, and online gambling / substance resilience across 5 school regions.'}
                  </span>
                </li>
                <li>
                  <Sparkles size={13} className="about-bullet-icon" />
                  <span>
                    {isId
                      ? 'Melatih kesantunan 5 tingkatan register Martin Joos (Frozen, Formal, Consultative, Casual, Intimate) dengan rapor SWOT & sertifikat MPLS Ramah.'
                      : 'Practices poised switching across Martin Joos’s 5 registers with an automated student SWOT report & completion certificate.'}
                  </span>
                </li>
              </ul>
            </div>
          </div>

          <div className="about-col">
            <div className="about-section-label">
              <UserCheck size={13} />
              <span>{isId ? 'Identitas Pembuat' : 'Creator & Developer'}</span>
            </div>
            <div className="apple-settings-group about-compact-rows">
              <div className="setting-row">
                <span>{isId ? 'Penggagas & Pengembang' : 'Creator & Developer'}</span>
                <strong>Muhariefin</strong>
              </div>
              <div className="setting-row">
                <span>{isId ? 'Ekosistem' : 'Ecosystem'}</span>
                <a
                  href="https://ajartama.rancangajar.com"
                  target="_blank"
                  rel="noreferrer"
                  className="about-link"
                >
                  <span>RancangAjar • Ajartama &amp; Sapatama</span>
                  <ExternalLink size={12} />
                </a>
              </div>
              <div className="setting-row">
                <span>{isId ? 'Teknologi' : 'Stack'}</span>
                <span className="about-meta-val">
                  <Code2 size={12} />
                  <span>React • TS • Ink (inkjs) • Web Audio</span>
                </span>
              </div>
            </div>

            <div className="about-section-label">
              <HeartHandshake size={13} />
              <span>{isId ? 'Kredit & Apresiasi Aplikasi Asli' : 'Original Game & Reference Credits'}</span>
            </div>
            <div className="apple-settings-group about-card-body about-stretch-card">
              <p className="about-credit-text">
                {isId ? (
                  <>
                    <strong>Inspirasi Aplikasi Asli — TeachQuest (Loxley Wood):</strong> Pola
                    peta kampus interaktif (<em>hub-and-storylet</em>) dan narasi bercabang
                    terinspirasi dari <strong>TeachQuest</strong> (<em>Loxley Wood</em>) karya{' '}
                    <strong>Michael Saiger</strong> &amp; tim riset pendidikan{' '}
                    <strong>University of York / University of Oxford</strong>.
                  </>
                ) : (
                  <>
                    <strong>Original Inspiration — TeachQuest (Loxley Wood):</strong> The
                    interactive campus hub-and-storylet structure is inspired by{' '}
                    <strong>TeachQuest</strong> (<em>Loxley Wood</em>) by{' '}
                    <strong>Michael Saiger</strong> &amp; researchers at{' '}
                    <strong>University of York / University of Oxford</strong>.
                  </>
                )}
              </p>
              <p className="about-credit-text" style={{ marginBottom: 0 }}>
                {isId ? (
                  <>
                    <strong>Adaptasi Independen MPLS Ramah:</strong> Dibangun di atas arsitektur
                    baku <strong>Ajartama</strong> dengan seluruh cerita, regulasi MPLS 2026,
                    ilustrasi murid baru, musik Nusantara non-copyright, <strong>Inkle Ink / inkjs</strong>,
                    &amp; kerangka <strong>Martin Joos (1967)</strong>.
                  </>
                ) : (
                  <>
                    <strong>Independent Friendly MPLS Adaptation:</strong> Built on the shared{' '}
                    <strong>Ajartama</strong> architecture with original 2026 MPLS stories,
                    student artwork, royalty-free Nusantara audio, <strong>Inkle Ink / inkjs</strong>,
                    &amp; <strong>Martin Joos (1967)</strong>.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>

        <div className="modal-footer-row" style={{ justifyContent: 'flex-end' }}>
          <button
            type="button"
            className="btn-primary-gold compact-btn"
            onClick={onClose}
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  );
}
