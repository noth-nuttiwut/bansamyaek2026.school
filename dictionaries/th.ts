/**
 * Thai strings (primary language). `en.ts` must provide the same keys: its type is derived from this file.
 *
 * Official wording (school name, slogan, philosophy, department names) is copied from the existing site;
 * do not reword it without the school's confirmation.
 */
const th = {
  meta: {
    siteName: 'โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์',
    homeTitle: 'โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ | Bansamyaek School',
    description:
      'โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จ.ชลบุรี ขับเคลื่อนด้วยนวัตกรรม ทำโรงเรียนให้เหมือนบ้าน ประสานสัมพันธ์ชุมชน ยกระดับผลการเรียนรู้ สู่ทักษะในอนาคต',
    logoAlt: 'โรงเรียนบ้านสามแยก อำเภอเกาะจันทร์',
  },
  common: {
    schoolName: 'โรงเรียนบ้านสามแยก',
    /** The name in the other language, shown under the main name. */
    schoolNameAlt: 'Bansamyaek School',
    logoAlt: 'ตราสัญลักษณ์โรงเรียนบ้านสามแยก',
    skipToContent: 'ข้ามไปยังเนื้อหาหลัก',
    newTab: '(เปิดในแท็บใหม่)',
    loading: 'กำลังโหลด…',
    viewAll: 'ดูทั้งหมด',
    breadcrumb: 'เส้นทาง',
  },
  header: {
    navLabel: 'เมนูหลัก',
    openMenu: 'เปิดเมนู',
    closeMenu: 'ปิดเมนู',
    toDark: 'เปลี่ยนเป็นโหมดมืด',
    toLight: 'เปลี่ยนเป็นโหมดสว่าง',
    darkTitle: 'โหมดมืด',
    lightTitle: 'โหมดสว่าง',
    languageLabel: 'เลือกภาษา',
    contactLinks: 'ช่องทางติดต่อ',
    itaShort: 'ITA ข้อมูลสาธารณะ',
  },
  nav: {
    home: 'หน้าแรก',
    about: 'เกี่ยวกับโรงเรียน',
    news: 'ข่าวสาร',
    staff: 'บุคลากร',
    ita: 'ITA',
    gallery: 'ภาพกิจกรรม',
    eLearning: 'E-Learning',
    contact: 'ติดต่อ',
  },
  footer: {
    tagline: 'จัดการศึกษาอย่างมีคุณภาพ พัฒนาผู้เรียนตามมาตรฐานสากล บนพื้นฐานความเป็นไทย',
    contactHeading: 'ติดต่อสอบถาม',
    location: 'อ.เกาะจันทร์ จ.ชลบุรี',
    servicesHeading: 'E-Service',
    chon2: 'สำนักงานเขตพื้นที่การศึกษาประถมศึกษา ชลบุรี เขต 2',
    itaLink: 'ITA / ข้อมูลสาธารณะ',
    privacy: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล',
    facebook: 'Facebook โรงเรียนบ้านสามแยก',
    youtube: 'YouTube โรงเรียนบ้านสามแยก',
  },
  /** Shown on English pages whose content exists only in Thai (unused in Thai). */
  thaiOnly: {
    note: 'เนื้อหาในหน้านี้มีเฉพาะภาษาไทย',
    switchLabel: 'อ่านหน้านี้ในภาษาไทย',
  },
  notFound: {
    title: 'ไม่พบหน้าที่ต้องการ',
    text: 'หน้าที่คุณค้นหาอาจถูกย้าย เปลี่ยนชื่อ หรือไม่มีอยู่ในเว็บไซต์โรงเรียนบ้านสามแยก',
    home: 'กลับหน้าแรก',
    ita: 'ข้อมูล ITA',
  },
  gallery: {
    /** Kept from the previous gallery page. */
    title: 'ภาพกิจกรรมโรงเรียน',
    intro: 'บันทึกความทรงจำและกิจกรรมต่าง ๆ ของชาวบ้านสามแยก',
    description: 'ประมวลภาพกิจกรรมของโรงเรียนบ้านสามแยก อำเภอเกาะจันทร์ จังหวัดชลบุรี',
    albumDescription: (album: string, count: number) => `ภาพกิจกรรม ${album} ของโรงเรียนบ้านสามแยก จำนวน ${count} ภาพ`,
    stats: (albums: number, photos: number) => `${albums} อัลบั้ม · ${photos} ภาพ`,
    albumsTitle: 'อัลบั้มภาพ',
    photoCount: (count: number) => `${count} ภาพ`,
    photoAlt: (album: string, n: number, total: number) => `${album} ภาพที่ ${n} จาก ${total}`,
    albumNav: 'อัลบั้มภาพกิจกรรม',
    allAlbums: 'อัลบั้มทั้งหมด',
    empty: 'ยังไม่มีภาพกิจกรรมในขณะนี้',
    lightbox: {
      close: 'ปิดภาพขยาย',
      prev: 'ภาพก่อนหน้า',
      next: 'ภาพถัดไป',
      photo: 'ภาพที่',
      of: 'จาก',
      hint: 'ปัดซ้ายหรือขวาเพื่อเปลี่ยนภาพ',
    },
  },
  home: {
    hero: {
      affiliation: 'สังกัด สพป.ชลบุรี เขต 2',
      location: 'อำเภอเกาะจันทร์ จังหวัดชลบุรี',
      /** Slogan from the previous homepage. Each entry: [text, highlighted word, text after]. */
      motto: [
        ['ขับเคลื่อนด้วย', 'นวัตกรรม', ''],
        ['ทำโรงเรียนให้เหมือน', 'บ้าน', ''],
        ['ประสานสัมพันธ์', 'ชุมชน', ''],
        ['ยกระดับผลการ', 'เรียนรู้', ''],
        ['สู่ทักษะใน', 'อนาคต', ''],
      ] as [string, string, string][],
      mottoSeparator: ' ',
      ctaAbout: 'รู้จักโรงเรียน',
      ctaIta: 'ข้อมูลสาธารณะ (ITA)',
      photoAlt: 'นักเรียนโรงเรียนบ้านสามแยกในห้องเรียน',
    },
    quick: {
      label: 'ทางลัด',
      ita: { title: 'ITA / OIT', text: 'เอกสารเปิดเผยข้อมูลสาธารณะ O1–\u2060O43' },
      news: { title: 'ข่าวสารบ้านสามแยก', text: 'วารสารและข่าวประชาสัมพันธ์' },
      eLearning: { title: 'E-Learning', text: 'ห้องเรียนออนไลน์' },
      contact: { title: 'ติดต่อโรงเรียน', text: 'ที่อยู่ แผนที่ เบอร์โทร' },
    },
    news: {
      kicker: 'ข่าวและประกาศ',
      title: 'สารบ้านสามแยก ฉบับล่าสุด',
      more: 'ดูข่าวทั้งหมด',
      noticesTitle: 'ประกาศโรงเรียน',
      procurementBadge: 'จัดซื้อจัดจ้าง',
      publishedOn: 'ประกาศ ณ วันที่',
      page: 'หน้า',
      of: 'จาก',
      empty: 'ยังไม่มีข่าวในขณะนี้',
      facebookTitle: 'โพสต์ล่าสุดจาก Facebook',
      facebookText: 'ข่าวและภาพกิจกรรมที่โรงเรียนโพสต์บนเพจ Facebook',
      facebookLoad: 'แสดงโพสต์จาก Facebook',
      facebookHint: 'เนื้อหาจะโหลดจาก Facebook เมื่อกดปุ่ม',
      facebookOpen: 'เปิดเพจ Facebook',
      facebookFrameTitle: 'โพสต์ล่าสุดจากเพจ Facebook โรงเรียนบ้านสามแยก',
    },
    director: {
      kicker: 'ผู้บริหารโรงเรียน',
      role: 'ผู้อำนวยการโรงเรียนบ้านสามแยก',
      philosophyLabel: 'ปรัชญาโรงเรียน',
      photoAlt: (name: string) => `${name} ผู้อำนวยการโรงเรียนบ้านสามแยก`,
    },
    philosophy: {
      pali: 'ปญฺญา นรนํ รตนํ',
      meaning: 'ปัญญาเป็นแก้วของนรชน',
    },
    about: {
      kicker: 'เกี่ยวกับโรงเรียน',
      title: 'วิสัยทัศน์ การเรียนการสอน และการบริหาร',
      levelsTitle: 'ระดับชั้นที่เปิดสอน',
      levelsValue: 'อนุบาล 1 – ประถมศึกษาปีที่ 6',
      levelsText: 'ระดับปฐมวัยและประถมศึกษา',
      visionTitle: 'วิสัยทัศน์และพันธกิจ',
      visionText: 'เป้าหมายและแนวทางการดำเนินงานเพื่อมุ่งสู่ความสำเร็จทางการศึกษาอย่างยั่งยืน',
      historyTitle: 'ประวัติโรงเรียน',
      historyText: 'ความเป็นมาและรากฐานของโรงเรียนบ้านสามแยก จากอดีตจนถึงปัจจุบัน',
      readMore: 'อ่านเพิ่มเติม',
      departmentsTitle: 'โครงสร้างการบริหารงาน',
      departments: {
        academic: { title: 'งานวิชาการ', text: 'พัฒนาการเรียนการสอนและหลักสูตร' },
        budget: { title: 'งานงบประมาณ', text: 'บริหารจัดการงบประมาณอย่างโปร่งใส' },
        personnel: { title: 'งานบุคลากร', text: 'ส่งเสริมวิชาชีพบุคลากรสู่ความเป็นเลิศ' },
        general: { title: 'งานบริหารทั่วไป', text: 'ดูแลอาคารสถานที่ให้ปลอดภัย' },
      },
    },
    activities: {
      kicker: 'ชีวิตในโรงเรียน',
      title: 'ภาพกิจกรรม',
      more: 'ดูภาพทั้งหมด',
      photoAlt: (album: string) => `${album} โรงเรียนบ้านสามแยก`,
    },
    achievements: {
      kicker: 'ความภาคภูมิใจ',
      title: 'ผลงานของครู',
      imageAlt: (n: number) => `ผลงานของครูโรงเรียนบ้านสามแยก ภาพที่ ${n}`,
    },
    video: {
      kicker: 'วิดีโอนำเสนอโรงเรียน',
      /** The video's own title on YouTube, without the school name. */
      title: 'คีตะมวยไทย (Soft Power)',
      text: 'ชมวิดีโอนำเสนอโรงเรียนบ้านสามแยก และวิดีโออื่น ๆ ของโรงเรียนได้ที่ช่อง YouTube ของโรงเรียน',
      channel: 'ช่อง YouTube ของโรงเรียน',
      play: 'เล่นวิดีโอ',
    },
    visit: {
      kicker: 'ติดต่อและเยี่ยมชม',
      title: 'ติดต่อโรงเรียนบ้านสามแยก',
      addressLabel: 'ที่อยู่',
      phoneLabel: 'โทรศัพท์',
      emailLabel: 'อีเมล',
      directionsLabel: 'เดินทางมาโรงเรียน',
      directionsAction: 'นำทางด้วย Google Maps',
      socialLabel: 'ติดตามโรงเรียน',
      mapTitle: 'แผนที่ตั้งโรงเรียนบ้านสามแยก (Google Maps)',
      mapButton: 'แสดงแผนที่',
      mapHint: 'แผนที่จะโหลดจาก Google เมื่อกดปุ่ม',
      mapPlace: 'บ้านสามแยก ต.ท่าบุญมี อ.เกาะจันทร์',
    },
  },
};

export default th;
export type Dictionary = typeof th;
