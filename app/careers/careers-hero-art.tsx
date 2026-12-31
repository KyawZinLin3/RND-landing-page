"use client";

import { useSiteLanguage } from "../components/language-provider";
import Image from "next/image";

export default function CareersHeroArt() {
  const isThai = useSiteLanguage().language === "th";
  return <div className="careers-hero-art">
    <div className="careers-hero-glow" aria-hidden="true" />
    <Image
      src="/optimized/careers-hr-team.webp"
      alt={isThai ? "พนักงานหญิงชาวเมียนมาสามคนจาก Reliance and Trust พร้อมต้อนรับเพื่อนร่วมงานใหม่" : "Three Burmese women on the Reliance and Trust team, ready to welcome new colleagues"}
      width={1472}
      height={1088}
      priority
      className="careers-hr-image"
    />
    <div className="careers-hiring-badge">
      <span className="careers-hiring-logo"><Image src="/optimized/mingalarpar-logo-transparent.webp" alt="Mingalarpar" width={48} height={48} /></span>
      <span className="careers-hiring-copy"><small>{isThai ? "งานที่ R&T" : "R&T Careers"}</small><strong>{isThai ? "เปิดรับสมัคร" : "We’re hiring"}</strong><span>{isThai ? "มาร่วมทีมกับเรา" : "Join our team"}</span></span>
    </div>
  </div>;
}
