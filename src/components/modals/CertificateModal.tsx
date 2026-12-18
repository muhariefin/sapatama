import { useEffect, useState } from 'react';
import { Award, Check, Download, X } from 'lucide-react';
import {
  CertificatePayload,
  downloadCertificatePng,
  renderCertificateDataUrl,
} from '../../core/certificateGenerator';
import { UI_STRINGS } from '../../data/uiStrings';

interface CertificateModalProps {
  open: boolean;
  onClose: () => void;
  payload: CertificatePayload;
}

export function CertificateModal({ open, onClose, payload }: CertificateModalProps) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadedFile, setDownloadedFile] = useState<string | null>(null);

  const t = UI_STRINGS[payload.locale];

  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setPreviewUrl(null);
    setDownloadedFile(null);

    renderCertificateDataUrl(payload)
      .then((url) => {
        if (!cancelled) setPreviewUrl(url);
      })
      .catch(() => {
        if (!cancelled) setPreviewUrl(null);
      });

    return () => {
      cancelled = true;
    };
  }, [
    open,
    payload.studentName,
    payload.customSchoolName,
    payload.studentGender,
    payload.profile.id,
    payload.locale,
    payload.regionId,
    payload.speechStyle,
    payload.report.overallScore,
    payload.isSamplePreview,
  ]);

  if (!open) return null;

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const fname = await downloadCertificatePng(payload);
      setDownloadedFile(fname);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel certificate-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-label={t.certModalTitle}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={20} style={{ color: 'var(--apple-gold-text)' }} />
            <h3 className="modal-title">{t.certModalTitle}</h3>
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

        {payload.isSamplePreview && (
          <p className="cert-preview-note">{t.certSampleHint}</p>
        )}

        <div className="cert-preview-frame">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt={t.certModalTitle}
              className="cert-preview-img"
            />
          ) : (
            <div className="cert-loading">{t.certGenerating}</div>
          )}
        </div>

        <div className="modal-footer-row">
          <div className="cert-status-msg">
            {downloadedFile ? (
              <span style={{ color: 'var(--apple-green)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Check size={15} />
                <span>
                  {t.certDownloaded}: <strong>{downloadedFile}</strong>
                </span>
              </span>
            ) : (
              <span>{t.certFormatInfo}</span>
            )}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-secondary-glass compact-btn"
              onClick={onClose}
            >
              {t.close}
            </button>
            <button
              type="button"
              className="btn-primary-gold compact-btn"
              disabled={downloading || !previewUrl}
              onClick={() => void handleDownload()}
            >
              <Download size={16} />
              <span>{downloading ? t.certGenerating : t.downloadCertBtn}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
