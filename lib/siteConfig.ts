// lib/siteConfig.ts

/**
 * Public base URL of the site, used for canonical URLs, Open Graph, sitemap and robots.
 * On Vercel, VERCEL_PROJECT_PRODUCTION_URL is the project's production domain (and follows a
 * custom domain if one is added later). The fallback, used by builds outside Vercel, is the current
 * production domain (verified 2026-12-12; the old og:url domain bansamyaek2026-school.vercel.app returns 404).
 */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://bansamyaek-school.vercel.app";

export const SITE_CONFIG = {
  schoolName: "โรงเรียนบ้านสามแยก",
  schoolNameEng: "Bansamyaek School",
  deputy: "สำนักงานเขตพื้นที่การศึกษาประถมศึกษาชลบุรีเขต 2",
  contact: {
    address: "เลขที่ 40 หมู่ 5 ตำบลท่าบุญมี อำเภอเกาะจันทร์ จังหวัดชลบุรี 20240",
    phone: "+66 (038) 209 086",
    /** Domestic display form and dial link, used by the header, homepage and footer. */
    phoneDisplay: "038 209 086",
    phoneHref: "tel:+6638209086",
    email: "bansamyaek68.school@gmail.com",
    /** Google Maps place page (cid of "Ban Sam Yaek School", the place in mapUrl). */
    mapsPlaceUrl: "https://maps.google.com/?cid=5868488423585373340",
    mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3881.4723603899415!2d101.31572857631551!3d13.383051686971452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x311d298af158d1fd%3A0x51710f20f04c5c9c!2sBan%20Sam%20Yaek%20School!5e0!3m2!1sen!2sth!4v1692944742258!5m2!1sen!2sth"
  },
  social: {
    facebook: "https://www.facebook.com/bansamyeak",
    youtube: "https://www.youtube.com/@SamyarkSchool",
    amss: "https://amss.chon2.go.th/",
    chon2: "https://www.chon2.go.th/news/",
    fbChon2 :"https://www.facebook.com/profile.php?id=100076660265075",
    emoney: "https://chon2.ksom2.net/money/index_desktop.php"
  },
  itaYear: "2569",
};