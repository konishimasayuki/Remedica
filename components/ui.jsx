"use client";

import Link from "next/link";
import { useState } from "react";
import { GENRE_PHOTO, GENRES, TAGS, px } from "@/lib/data";
import { STATUS_JA, STATUS_STYLE } from "@/lib/logic";

export function LogoMark({ size = 30, inverse = false }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} role="img" aria-label="ReMedica">
      <rect width="64" height="64" rx="16" fill={inverse ? "#FFFFFF" : "#1F6FEB"} />
      <text x="31" y="42" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="27" fontWeight="800" fill={inverse ? "#1F6FEB" : "#FFFFFF"}>
        Re
      </text>
      <circle cx="50" cy="14" r="4.5" fill="#FFB020" />
    </svg>
  );
}

export function Logo({ href = "/", sub, inverse = false }) {
  return (
    <Link href={href} className="logo" style={{ color: inverse ? "#fff" : undefined }}>
      <LogoMark size={30} />
      <span className="logo-word">
        <span style={{ color: inverse ? "#fff" : "#1F6FEB" }}>Re</span>Medica
      </span>
      {sub ? <span className="logo-sub">{sub}</span> : null}
    </Link>
  );
}

const ICONS = {
  us: (
    <>
      <rect x="10" y="12" width="28" height="20" rx="3" />
      <path d="M18 40h12M24 32v8M42 20c4 2 4 8 0 10" />
    </>
  ),
  endo: <path d="M8 36c8 0 8-10 16-10s8-14 16-14M40 12a3 3 0 106 0 3 3 0 10-6 0" />,
  xray: (
    <>
      <rect x="10" y="8" width="28" height="32" rx="3" />
      <path d="M24 14v20M18 18c4 2 8 2 12 0M17 24c5 2 9 2 14 0M18 30c4 2 8 2 12 0" />
    </>
  ),
  ecg: (
    <>
      <rect x="6" y="10" width="36" height="26" rx="3" />
      <path d="M10 24h7l3-7 4 13 3-6h11" />
    </>
  ),
  lab: <path d="M18 8h12M20 8v12L10 38a2 2 0 002 3h24a2 2 0 002-3L28 20V8M15 30h18" />,
  surgery: <path d="M10 38L30 18M28 12l8 8M12 12l24 24" />,
  bed: <path d="M6 34V14M6 26h36v8M42 34V22a4 4 0 00-4-4H20v8M12 22a3 3 0 106 0 3 3 0 10-6 0" />,
  steril: (
    <>
      <rect x="8" y="10" width="32" height="28" rx="4" />
      <circle cx="24" cy="24" r="8" />
      <path d="M24 18v6l4 3" />
    </>
  ),
  physio: <path d="M14 10v28M34 10v28M14 18h20M14 30h20M10 24h4M34 24h4" />,
  dental: <path d="M16 10c-5 0-8 4-7 10 1 5 3 7 4 14 1 4 4 4 5 0l2-7c1-3 4-3 5 0l2 7c1 4 4 4 5 0 1-7 3-9 4-14 1-6-2-10-7-10-3 0-5 2-7 2s-4-2-6-2z" />,
  box: <path d="M8 16l16-8 16 8v18l-16 8-16-8zM8 16l16 8 16-8M24 24v18" />,
};

const TINTS = ["#E0EBFF", "#E6F4EA", "#FFF4DD", "#EEF2F7", "#F3E8FF", "#E0F2FE"];

// 商品写真。写真がない商品はジャンルのアイコンを表示（本番は Supabase Storage の写真）
export function ItemThumb({ item, ratio = "1 / 1", label, photoIndex = 0, size = 640 }) {
  const [broken, setBroken] = useState(false);
  const g = GENRES.find((x) => x.id === item.genre);
  const idx = (item.id || "").split("").reduce((s, c) => s + c.charCodeAt(0), 0) % TINTS.length;
  // 商品写真がなければジャンルの写真（デモ用）
  const photo = item.photos?.length ? item.photos[photoIndex] : photoIndex === 0 && !item.noGenrePhoto ? GENRE_PHOTO[item.genre] : null;
  const h = Math.round(size * 0.75);
  return (
    <div className="thumb" style={{ aspectRatio: ratio, background: TINTS[idx] }}>
      {photo && !broken ? (
        <img src={px(photo, size, h)} alt="" loading="lazy" onError={() => setBroken(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        <svg viewBox="0 0 48 48" width="42%" height="42%" fill="none" stroke="#1F6FEB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {ICONS[g?.icon || "box"]}
        </svg>
      )}
      {label ? <span className="thumb-label">{label}</span> : null}
    </div>
  );
}

export function Tag({ id, lang = "ja" }) {
  const t = TAGS[id];
  if (!t) return null;
  return <span className={`tag ${t.cls}`}>{t[lang] || t.en}</span>;
}

export function Badge({ children, tone = "gray" }) {
  return <span className={`badge b-${tone}`}>{children}</span>;
}

export function StatusBadge({ status, text }) {
  return <span className={`status ${STATUS_STYLE[status] || "st-gray"}`}>{text || STATUS_JA[status] || status}</span>;
}

export function Icon({ name, size = 20, color = "currentColor" }) {
  const p = {
    home: <path d="M3 11l9-7 9 7v9H3z" />,
    search: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-4-4" />
      </>
    ),
    heart: <path d="M12 20s-7-4.5-7-10a4 4 0 017-2.5A4 4 0 0119 10c0 5.5-7 10-7 10z" />,
    chat: <path d="M4 5h16v11H8l-4 4z" />,
    user: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c1-4 4-6 8-6s7 2 8 6" />
      </>
    ),
    bell: (
      <>
        <path d="M6 8a6 6 0 1112 0c0 7 3 8 3 8H3s3-1 3-8" />
        <path d="M10 20a2 2 0 004 0" />
      </>
    ),
    globe: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" />
      </>
    ),
    check: <path d="M5 12l5 5 9-10" />,
    shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
    video: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="M16 10l5-3v10l-5-3" />
      </>
    ),
    flag: <path d="M5 21V4h11l-2 4 2 4H5" />,
    share: (
      <>
        <circle cx="18" cy="5" r="2.5" />
        <circle cx="6" cy="12" r="2.5" />
        <circle cx="18" cy="19" r="2.5" />
        <path d="M8 11l8-5M8 13l8 5" />
      </>
    ),
    menu: <path d="M4 7h16M4 12h16M4 17h16" />,
    plus: <path d="M12 5v14M5 12h14" />,
    back: <path d="M15 5l-7 7 7 7" />,
    sparkle: <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z" />,
    file: <path d="M7 3h7l5 5v13H7zM14 3v5h5" />,
    upload: <path d="M12 16V4M7 9l5-5 5 5M5 20h14" />,
  }[name];
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {p}
    </svg>
  );
}

export function Modal({ title, onClose, children, footer }) {
  return (
    <div className="modal-back" onClick={onClose}>
      {/* biome-ignore lint/a11y/useSemanticElements: 背景クリックで閉じるためdivで実装 */}
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h3>{title}</h3>
          <button type="button" className="btn-icon" onClick={onClose} aria-label="閉じる">
            ×
          </button>
        </div>
        <div className="modal-body">{children}</div>
        {footer ? <div className="modal-foot">{footer}</div> : null}
      </div>
    </div>
  );
}

export function Stat({ label, value, sub, href }) {
  const inner = (
    <>
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {sub ? <div className="stat-sub">{sub}</div> : null}
    </>
  );
  return href ? (
    <Link href={href} className="card stat">
      {inner}
    </Link>
  ) : (
    <div className="card stat">{inner}</div>
  );
}

export function Empty({ children }) {
  return <div className="empty">{children}</div>;
}

export function Tabs({ tabs, value, onChange }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => (
        <button key={t.id} type="button" role="tab" aria-selected={value === t.id} className={value === t.id ? "tab on" : "tab"} onClick={() => onChange(t.id)}>
          {t.label}
          {t.count != null ? <span className="tab-count">{t.count}</span> : null}
        </button>
      ))}
    </div>
  );
}

export function ReportButton({ onSubmit, reasons, label = "通報", lang = "ja", className = "btn btn-ghost" }) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState(reasons[0].id);
  const [text, setText] = useState("");
  return (
    <>
      <button type="button" className={className} onClick={() => setOpen(true)}>
        <Icon name="flag" size={16} /> {label}
      </button>
      {open ? (
        <Modal
          title={label}
          onClose={() => setOpen(false)}
          footer={
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onSubmit(reason, text);
                setOpen(false);
              }}
            >
              {lang === "ja" ? "送信" : "Submit"}
            </button>
          }
        >
          <div className="stack">
            {reasons.map((r) => (
              <label key={r.id} className="radio">
                <input type="radio" name="reason" checked={reason === r.id} onChange={() => setReason(r.id)} />
                {r[lang] || r.en}
              </label>
            ))}
            <textarea rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder={lang === "ja" ? "詳しい内容（任意）" : "Details (optional)"} />
          </div>
        </Modal>
      ) : null}
    </>
  );
}
