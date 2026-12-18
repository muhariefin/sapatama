import { SwotReport } from './swotAnalyzer';
import { PILLAR_META } from '../data/uiStrings';
import {
  Locale,
  SchoolRegion,
  SpeechStyle,
  StudentGender,
  StudentTrackProfile,
} from '../types/game';
import { resolveSchoolName } from '../data/trackDatabase';
import { DEFAULT_REGION_ID, getRegionProfile } from '../data/regionDatabase';

export interface CertificatePayload {
  studentName: string;
  studentGender: StudentGender;
  customSchoolName: string;
  regionId?: SchoolRegion;
  speechStyle?: SpeechStyle;
  avatarUrl: string;
  profile: StudentTrackProfile;
  locale: Locale;
  report: SwotReport;
  predicateText: string;
  isSamplePreview?: boolean;
}

function loadImageSafe(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number,
  maxLines = 3
): number {
  const words = text.split(/\s+/);
  let line = '';
  let currY = y;
  let lineCount = 0;

  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      lineCount++;
      if (lineCount >= maxLines) {
        let trimmed = line;
        while (ctx.measureText(`${trimmed}…`).width > maxWidth && trimmed.length > 4) {
          trimmed = trimmed.slice(0, -1);
        }
        ctx.fillText(`${trimmed}…`, x, currY);
        return currY + lineHeight;
      }
      ctx.fillText(line, x, currY);
      line = words[i];
      currY += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, x, currY);
    currY += lineHeight;
  }
  return currY;
}

function buildSerialNumber(name: string, score: number): string {
  const year = new Date().getFullYear();
  let hash = score * 31;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 37 + name.charCodeAt(i)) % 9999;
  }
  const code = String(Math.abs(hash) + 1000).slice(0, 4);
  return `SPT-MPLS-${year}-${code}`;
}

export function sanitizeFilename(raw: string): string {
  return raw
    .trim()
    .replace(/[^a-zA-Z0-9\s-_]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 48);
}

async function renderCertificateCanvas(payload: CertificatePayload): Promise<HTMLCanvasElement> {
  const W = 1920;
  const H = 1358;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context unavailable');

  const isId = payload.locale === 'id';
  const c = payload.profile.content[payload.locale];
  const schoolName = resolveSchoolName(
    payload.profile,
    payload.locale,
    payload.customSchoolName
  );
  const regionProfile = getRegionProfile(payload.regionId ?? DEFAULT_REGION_ID);
  const regionShort = regionProfile.content[payload.locale].shortLabel;
  const fallbackTitle =
    payload.studentGender === 'male'
      ? isId
        ? 'Siswa Baru Hebat'
        : 'New Student'
      : isId
      ? 'Siswi Baru Hebat'
      : 'New Student';
  const recipientName = payload.studentName.trim() || fallbackTitle;
  const sans =
    "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Plus Jakarta Sans', 'Segoe UI', sans-serif";
  const serif = "Georgia, 'Times New Roman', serif";

  // 1. Archival Ivory Parchment Background with subtle radial illumination
  const bgGrad = ctx.createRadialGradient(W * 0.5, H * 0.35, 120, W * 0.5, H * 0.5, W * 0.72);
  bgGrad.addColorStop(0, '#FFFDF9');
  bgGrad.addColorStop(0.65, '#F8F5EC');
  bgGrad.addColorStop(1, '#EFEAD9');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, W, H);

  // Subtle decorative center watermark circle
  ctx.save();
  ctx.strokeStyle = 'rgba(196, 146, 43, 0.08)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 340, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(W / 2, H / 2, 300, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // 2. Classic Navy & Gold Ornamental Frame
  ctx.strokeStyle = '#162642';
  ctx.lineWidth = 10;
  drawRoundedRect(ctx, 42, 42, W - 84, H - 84, 24);
  ctx.stroke();

  ctx.strokeStyle = '#C4922B';
  ctx.lineWidth = 3;
  drawRoundedRect(ctx, 60, 60, W - 120, H - 120, 16);
  ctx.stroke();

  // Gold corner accents
  const corners = [
    [76, 76, 1, 1],
    [W - 76, 76, -1, 1],
    [76, H - 76, 1, -1],
    [W - 76, H - 76, -1, -1],
  ];
  ctx.strokeStyle = '#C4922B';
  ctx.lineWidth = 4;
  for (const [cx, cy, dx, dy] of corners) {
    ctx.beginPath();
    ctx.moveTo(cx, cy + dy * 42);
    ctx.lineTo(cx, cy);
    ctx.lineTo(cx + dx * 42, cy);
    ctx.stroke();
  }

  // Optional sample preview ribbon pill
  if (payload.isSamplePreview) {
    ctx.save();
    drawRoundedRect(ctx, W - 395, 86, 300, 40, 20);
    ctx.fillStyle = 'rgba(217, 119, 6, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(217, 119, 6, 0.65)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#9A5B00';
    ctx.font = `700 17px ${sans}`;
    ctx.textAlign = 'center';
    ctx.fillText(
      isId ? 'CONTOH PRATINJAU SERTIFIKAT' : 'SAMPLE CERTIFICATE PREVIEW',
      W - 245,
      112
    );
    ctx.restore();
  }

  // 3. Header Section
  ctx.textAlign = 'center';
  drawRoundedRect(ctx, W / 2 - 380, 92, 760, 42, 21);
  ctx.fillStyle = 'rgba(22, 38, 66, 0.08)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(196, 146, 43, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = '#8A6012';
  ctx.font = `700 17px ${sans}`;
  ctx.fillText(
    isId
      ? 'SAPATAMA • SIMULASI 5 HARI MPLS RAMAH SMP & SMA'
      : 'SAPATAMA • 5-DAY FRIENDLY MPLS SIMULATION (SMP & SMA)',
    W / 2,
    119
  );

  ctx.fillStyle = '#162642';
  ctx.font = `700 54px ${serif}`;
  ctx.fillText(
    isId ? 'SERTIFIKAT KELULUSAN MPLS RAMAH' : 'FRIENDLY MPLS COMPLETION CERTIFICATE',
    W / 2,
    198
  );

  ctx.fillStyle = '#53627A';
  ctx.font = `600 18.5px ${sans}`;
  ctx.fillText(
    isId
      ? 'PERMENDIKDASMEN 12/2026 • PPKSP 46/2023 • 7 KAIH • 8 PROFIL LULUSAN & ANALISIS SWOT'
      : 'REG. 12/2026 • PPKSP 46/2023 • 7 HABITS • 8 GRADUATE DIMENSIONS & SWOT REPORT',
    W / 2,
    236
  );

  // Ornamental divider rule
  const divGrad = ctx.createLinearGradient(W / 2 - 340, 0, W / 2 + 340, 0);
  divGrad.addColorStop(0, 'rgba(196, 146, 43, 0)');
  divGrad.addColorStop(0.5, '#C4922B');
  divGrad.addColorStop(1, 'rgba(196, 146, 43, 0)');
  ctx.strokeStyle = divGrad;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(W / 2 - 340, 260);
  ctx.lineTo(W / 2 + 340, 260);
  ctx.stroke();

  // 4. Recipient Hero Card (Avatar + Student Name + Score Medallion)
  const heroX = 110;
  const heroY = 290;
  const heroW = W - 220;
  const heroH = 228;
  drawRoundedRect(ctx, heroX, heroY, heroW, heroH, 22);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(22, 38, 66, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Student Avatar (Left)
  const avatarImg = await loadImageSafe(payload.avatarUrl);
  const avCx = heroX + 106;
  const avCy = heroY + heroH / 2;
  const avR = 70;
  ctx.save();
  ctx.beginPath();
  ctx.arc(avCx, avCy, avR, 0, Math.PI * 2);
  ctx.closePath();
  ctx.fillStyle = '#E8EDF5';
  ctx.fill();
  ctx.clip();
  if (avatarImg) {
    ctx.drawImage(avatarImg, avCx - avR, avCy - avR, avR * 2, avR * 2);
  }
  ctx.restore();
  ctx.strokeStyle = '#C4922B';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(avCx, avCy, avR + 2, 0, Math.PI * 2);
  ctx.stroke();

  // Recipient Info (Center-Left)
  const infoX = heroX + 210;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#6B778C';
  ctx.font = `600 18px ${sans}`;
  ctx.fillText(
    isId ? 'Diberikan dengan bangga kepada Peserta Didik Baru:' : 'Proudly presented to Incoming Student:',
    infoX,
    heroY + 52
  );

  // Auto-scale name font if long
  let nameFontSize = 46;
  ctx.font = `700 ${nameFontSize}px ${serif}`;
  while (ctx.measureText(recipientName).width > 900 && nameFontSize > 28) {
    nameFontSize -= 2;
    ctx.font = `700 ${nameFontSize}px ${serif}`;
  }
  ctx.fillStyle = '#162642';
  ctx.fillText(recipientName, infoX, heroY + 108);

  ctx.fillStyle = '#1F4B8E';
  ctx.font = `700 21.5px ${sans}`;
  ctx.fillText(
    `${c.trackName}  •  ${c.gradeLabel} (${c.phaseLabel})  •  ${c.gugusName}`,
    infoX,
    heroY + 150
  );

  ctx.fillStyle = '#4A5568';
  ctx.font = `600 19.5px ${sans}`;
  ctx.fillText(`${schoolName} (${regionShort})  •  ${c.clubShowcase}`, infoX, heroY + 186);

  // Score Ring Medallion (Right inside hero card)
  const ringCx = heroX + heroW - 295;
  const ringCy = heroY + heroH / 2;
  const ringR = 70;

  ctx.strokeStyle = 'rgba(22, 38, 66, 0.12)';
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR, 0, Math.PI * 2);
  ctx.stroke();

  const scoreAngle = (payload.report.overallScore / 100) * Math.PI * 2;
  const ringGrad = ctx.createLinearGradient(
    ringCx - ringR,
    ringCy - ringR,
    ringCx + ringR,
    ringCy + ringR
  );
  ringGrad.addColorStop(0, '#007AFF');
  ringGrad.addColorStop(1, '#C4922B');
  ctx.strokeStyle = ringGrad;
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(ringCx, ringCy, ringR, -Math.PI / 2, -Math.PI / 2 + scoreAngle);
  ctx.stroke();
  ctx.lineCap = 'butt';

  ctx.textAlign = 'center';
  ctx.fillStyle = '#162642';
  ctx.font = `800 44px ${sans}`;
  ctx.fillText(String(payload.report.overallScore), ringCx, ringCy + 8);
  ctx.fillStyle = '#9A6B12';
  ctx.font = `800 20px ${sans}`;
  ctx.fillText(payload.report.gradeLetter, ringCx, ringCy + 36);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#6B778C';
  ctx.font = `700 14px ${sans}`;
  ctx.fillText(isId ? 'SKOR MPLS RAMAH' : 'MPLS SCORE', ringCx + 90, ringCy - 24);
  ctx.fillStyle = '#162642';
  ctx.font = `700 18.5px ${sans}`;
  drawWrappedText(ctx, payload.report.gradeLabel, ringCx + 90, ringCy + 4, 185, 24, 3);

  // 5. Middle Section: Left = 4 MPLS Pillars | Right = Student SWOT Reflection Summary
  const midY = 548;
  const midH = 544;
  const leftX = 110;
  const leftW = 790;
  const rightX = leftX + leftW + 32;
  const rightW = W - rightX - 110;

  // Left Panel: 4 MPLS Character Pillars
  drawRoundedRect(ctx, leftX, midY, leftW, midH, 20);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(22, 38, 66, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#162642';
  ctx.font = `800 24px ${sans}`;
  ctx.fillText(
    isId ? 'Capaian 4 Pilar Karakter MPLS Ramah' : '4 Friendly MPLS Character Pillars',
    leftX + 32,
    midY + 48
  );

  ctx.fillStyle = '#6B778C';
  ctx.font = `600 16px ${sans}`;
  ctx.fillText(payload.predicateText, leftX + 32, midY + 76);

  let barY = midY + 116;
  for (const pillar of payload.report.pillars) {
    const meta = PILLAR_META[pillar.key];
    ctx.fillStyle = '#1D1D1F';
    ctx.font = `700 18.5px ${sans}`;
    ctx.textAlign = 'left';
    ctx.fillText(meta.label[payload.locale], leftX + 32, barY);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#162642';
    ctx.font = `800 21px ${sans}`;
    ctx.fillText(`${pillar.score} / 100`, leftX + leftW - 32, barY);

    // Track
    const trackX = leftX + 32;
    const trackW = leftW - 64;
    const trackY = barY + 14;
    drawRoundedRect(ctx, trackX, trackY, trackW, 14, 7);
    ctx.fillStyle = 'rgba(22, 38, 66, 0.1)';
    ctx.fill();

    // Fill
    drawRoundedRect(ctx, trackX, trackY, Math.max(24, (trackW * pillar.score) / 100), 14, 7);
    ctx.fillStyle = meta.color;
    ctx.fill();

    // Short description
    ctx.textAlign = 'left';
    ctx.fillStyle = '#53627A';
    ctx.font = `500 14.5px ${sans}`;
    drawWrappedText(ctx, meta.shortDesc[payload.locale], trackX, trackY + 36, trackW, 20, 2);

    barY += 104;
  }

  // Right Panel: Student SWOT Summary
  drawRoundedRect(ctx, rightX, midY, rightW, midH, 20);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.86)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(22, 38, 66, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.fillStyle = '#162642';
  ctx.font = `800 24px ${sans}`;
  ctx.fillText(
    isId ? 'Ringkasan Analisis Refleksi SWOT Pelajar' : 'Student SWOT Reflection Summary',
    rightX + 32,
    midY + 48
  );

  const swotRows = [
    {
      letter: 'S',
      title: isId ? 'Kekuatan (Yang Sudah Hebat)' : 'Strengths (Shining)',
      color: '#248A3D',
      soft: 'rgba(52, 199, 89, 0.15)',
      text: payload.report.strengths[0] ?? '',
    },
    {
      letter: 'W',
      title: isId ? 'Area Bertumbuh' : 'Growth Areas',
      color: '#C96900',
      soft: 'rgba(255, 149, 0, 0.15)',
      text: payload.report.weaknesses[0] ?? '',
    },
    {
      letter: 'O',
      title: isId ? 'Peluang Berkembang di Sekolah' : 'School Opportunities',
      color: '#007AFF',
      soft: 'rgba(0, 122, 255, 0.14)',
      text: payload.report.opportunities[0] ?? '',
    },
    {
      letter: 'T',
      title: isId ? 'Tantangan Remaja (Waspadai)' : 'Teen Risks to Watch',
      color: '#D70015',
      soft: 'rgba(255, 59, 48, 0.13)',
      text: payload.report.threats[0] ?? '',
    },
  ];

  let swotY = midY + 86;
  for (const row of swotRows) {
    drawRoundedRect(ctx, rightX + 30, swotY, rightW - 60, 102, 14);
    ctx.fillStyle = 'rgba(242, 244, 248, 0.72)';
    ctx.fill();

    // Letter badge
    drawRoundedRect(ctx, rightX + 44, swotY + 14, 32, 32, 8);
    ctx.fillStyle = row.soft;
    ctx.fill();
    ctx.fillStyle = row.color;
    ctx.font = `800 18px ${sans}`;
    ctx.textAlign = 'center';
    ctx.fillText(row.letter, rightX + 60, swotY + 36);

    // Title
    ctx.textAlign = 'left';
    ctx.fillStyle = '#162642';
    ctx.font = `700 17px ${sans}`;
    ctx.fillText(row.title, rightX + 88, swotY + 36);

    // Wrapped content
    ctx.fillStyle = '#3B4759';
    ctx.font = `500 15.5px ${sans}`;
    drawWrappedText(ctx, row.text, rightX + 44, swotY + 66, rightW - 92, 21, 2);

    swotY += 112;
  }

  // 6. Official Signature & Metadata Footer
  const footY = 1138;
  const dateStr = new Intl.DateTimeFormat(isId ? 'id-ID' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());
  const serial = buildSerialNumber(recipientName, payload.report.overallScore);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#53627A';
  ctx.font = `600 17px ${sans}`;
  ctx.fillText(
    `${isId ? 'Diterbitkan' : 'Issued'}: ${dateStr}   •   No. ${serial}`,
    114,
    footY + 34
  );
  ctx.fillStyle = '#162642';
  ctx.font = `700 18px ${sans}`;
  ctx.fillText(
    `${isId ? 'Fokus Karakter & Minat' : 'Character & Interest Focus'}: ${c.signatureGrowthFocus}`,
    114,
    footY + 68
  );
  ctx.fillStyle = '#6B778C';
  ctx.font = `500 14.5px ${sans}`;
  ctx.fillText(
    isId
      ? 'Rujukan: Permendikdasmen No. 12/2026 (MPLS Ramah) • Permendikbudristek No. 46/2023 (PPKSP) • UU No. 35/2014 • 7 KAIH'
      : 'Basis: Permendikdasmen No. 12/2026 (Friendly MPLS) • Permendikbudristek No. 46/2023 (PPKSP) • Law No. 35/2014 • 7 KAIH',
    114,
    footY + 98
  );

  // Signature block on right
  const sigCx = W - 295;
  ctx.save();
  ctx.strokeStyle = '#162642';
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(sigCx - 76, footY + 34);
  ctx.bezierCurveTo(sigCx - 42, footY - 8, sigCx - 16, footY + 46, sigCx + 10, footY + 12);
  ctx.bezierCurveTo(sigCx + 28, footY - 8, sigCx + 42, footY + 38, sigCx + 84, footY + 16);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = 'rgba(22, 38, 66, 0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(sigCx - 140, footY + 54);
  ctx.lineTo(sigCx + 140, footY + 54);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#162642';
  ctx.font = `700 20px ${sans}`;
  ctx.fillText('Pak Arif, M.Pd.', sigCx, footY + 80);
  ctx.fillStyle = '#53627A';
  ctx.font = `600 15px ${sans}`;
  ctx.fillText(
    isId ? `Ketua Panitia MPLS Ramah • ${schoolName}` : `Friendly MPLS Chair • ${schoolName}`,
    sigCx,
    footY + 104
  );

  return canvas;
}

export async function renderCertificateDataUrl(payload: CertificatePayload): Promise<string> {
  const canvas = await renderCertificateCanvas(payload);
  return canvas.toDataURL('image/png');
}

export async function downloadCertificatePng(payload: CertificatePayload): Promise<string> {
  const canvas = await renderCertificateCanvas(payload);
  const safeName = sanitizeFilename(
    payload.studentName || (payload.studentGender === 'male' ? 'Siswa-Baru' : 'Siswi-Baru')
  );
  const filename = `Sertifikat-Sapatama-${safeName || 'Pelajar'}.png`;

  await new Promise<void>((resolve) => {
    canvas.toBlob((blob) => {
      const link = document.createElement('a');
      link.download = filename;
      if (blob) {
        const url = URL.createObjectURL(blob);
        link.href = url;
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      } else {
        link.href = canvas.toDataURL('image/png');
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
      resolve();
    }, 'image/png');
  });

  return filename;
}
