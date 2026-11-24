import React, {useLayoutEffect, useRef, useState} from 'react';
import {certificateDetails, withCertificatePrintDensity} from './certificate-model.js';
import './illustrated-certificate.css';

function FittedText({children, width, ...props}) {
  const ref = useRef(null);
  const [compressed, setCompressed] = useState(false);
  useLayoutEffect(() => {
    const measure = () => {
      const text = ref.current;
      if (!text) return;
      // Measure natural width even when the previous render fitted the text.
      const previousLength = text.getAttribute('textLength');
      text.removeAttribute('textLength');
      const needsCompression = text.getComputedTextLength() > width;
      if (previousLength !== null) text.setAttribute('textLength', previousLength);
      setCompressed(needsCompression);
    };
    measure();
    let active = true;
    document.fonts?.ready.then(() => { if (active) measure(); });
    return () => { active = false; };
  }, [children, width]);
  return <text ref={ref} {...props} textLength={compressed ? width : undefined} lengthAdjust="spacingAndGlyphs">{children}</text>;
}

export default function IllustratedCertificate({player, rank}) {
  const details = certificateDetails(player, rank);
  const imageUrl = `${details.image}?v=print-master-2`;
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const imageRef = useRef(null);
  const download = async () => {
    setSaving(true); setError('');
    try {
      await document.fonts.ready;
      const canvas = document.createElement('canvas');
      canvas.width = 3300;
      canvas.height = 2550;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Center the illustration on US Letter with a quarter-inch top/bottom margin.
      const artworkScale = 2400 / 1102;
      ctx.translate((canvas.width - 1427 * artworkScale) / 2, 75);
      ctx.scale(artworkScale, artworkScale);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(imageRef.current, 0, 0, 1427, 1102);
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillStyle = '#171811'; ctx.font = 'italic 72px Georgia, serif';
      ctx.fillText(details.name, 714, 411, 620);
      ctx.fillStyle = '#123d49'; ctx.font = `${details.titleSize}px Georgia, serif`;
      ctx.fillText(details.title, details.titleX, 578, details.titleWidth);
      ctx.fillStyle = '#171811'; ctx.font = '31px Georgia, serif';
      ctx.fillText(details.virtue, 714, 780, 210);
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Image export failed');
      const url = URL.createObjectURL(await withCertificatePrintDensity(blob));
      const link = document.createElement('a');
      link.href = url; link.download = 'Norse-Nomad-Certificate.png';
      document.body.appendChild(link); link.click(); link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
    } catch { setError('The image could not be saved. Try again, or use Print / Save PDF.'); }
    finally { setSaving(false); }
  };
  return <>
    <div className="illustrated-certificate">
      <img className="certificate-load-source" ref={imageRef} src={imageUrl} alt="" onLoad={() => setLoaded(true)} onError={() => {setLoaded(false); setError('The certificate artwork could not load. Please reload this page.');}} />
      <svg viewBox="0 0 1427 1102" role="img" aria-label={`Norse Nomad certificate awarded to ${details.name}: ${details.title}. Virtue earned: ${details.virtue}.`}>
        <image href={imageUrl} width="1427" height="1102" />
        <g textAnchor="middle" dominantBaseline="central" fontFamily="Georgia, serif">
          <FittedText x="714" y="411" fontSize="72" fontStyle="italic" fill="#171811" width={620}>{details.name}</FittedText>
          <FittedText x={details.titleX} y="578" fontSize={details.titleSize} fill="#123d49" width={details.titleWidth}>{details.title}</FittedText>
          <FittedText x="714" y="780" fontSize="31" fill="#171811" width={210}>{details.virtue}</FittedText>
        </g>
      </svg>
    </div>
    <div className="certificate-actions">
      <button type="button" disabled={!loaded || saving} onClick={download}>{saving ? 'SAVING…' : 'DOWNLOAD CERTIFICATE'}</button>
      <button type="button" disabled={!loaded} onClick={() => window.print()}>PRINT / SAVE PDF</button>
    </div>
    {error && <p className="certificate-error" role="alert">{error}</p>}
  </>;
}
