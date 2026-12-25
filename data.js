// ================================================================
// ข้อมูลยาสีฟันฟลูออไรด์ ≥1400 ppm ในท้องตลาดประเทศไทย
// แหล่งข้อมูล: กองทันตสาธารณสุข กรมอนามัย กระทรวงสาธารณสุข
// ปรับปรุง พ.ศ. 2568 | รวม 74 รายการ
// ================================================================

const PRODUCTS = [

  {
    brand: "ยาสีฟันซิสเท็มมา",
    name: "รุ่น Ultra Care&Protect ไอซี่ มินต์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture83.png",
    imageAlt: "ยาสีฟันซิสเท็มมา รุ่น Ultra Care&Protect ไอซี่ มินต์"
  },

  {
    brand: "ยาสีฟันซิสเท็มมา",
    name: "รุ่น Ultra Care&Protect สปริง มินต์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture84.png",
    imageAlt: "ยาสีฟันซิสเท็มมา รุ่น Ultra Care&Protect สปริง มินต์"
  },

  {
    brand: "ยาสีฟันซิสเท็มมา",
    name: "รุ่น Ultra Care&Protect เชอร์รี่ บลอสซัม",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture85.png",
    imageAlt: "ยาสีฟันซิสเท็มมา รุ่น Ultra Care&Protect เชอร์รี่ บลอสซัม"
  },

  {
    brand: "ยาสีฟันซิสเท็มมา",
    name: "รุ่น Ultra Care&Protect แมกซี่ คูล",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture86.png",
    imageAlt: "ยาสีฟันซิสเท็มมา รุ่น Ultra Care&Protect แมกซี่ คูล"
  },

  {
    brand: "ยาสีฟันซอลส์",
    name: "รุ่น คิง เฮิร์บ",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture117.png",
    imageAlt: "ยาสีฟันซอลส์ รุ่น คิง เฮิร์บ"
  },

  {
    brand: "ยาสีฟันเดนทิสเต้",
    name: "รุ่น ยาสีฟันแปรงแห้งสำหรับเด็ก กลิ่นมิกซ์ ฟรุต",
    fluoride: 1500,
    age: "6 ปีขึ้นไป",
    props: [
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture138.png",
    imageAlt: "ยาสีฟันเดนทิสเต้ รุ่น ยาสีฟันแปรงแห้งสำหรับเด็ก กลิ่นมิกซ์ ฟรุต"
  },

  {
    brand: "ยาสีฟันเดนทิสเต้",
    name: "รุ่น Anticavity Max Fluoride (สูตรแปรงแห้ง)",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture140.png",
    imageAlt: "ยาสีฟันเดนทิสเต้ รุ่น Anticavity Max Fluoride (สูตรแปรงแห้ง)"
  },

  {
    brand: "ยาสีฟันเดนทิสเต้",
    name: "รุ่น Ultra Sensitive",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ",
      "ลดการสะสมของแบคทีเรีย",
      "ลดอาการเสียวฟัน",
      "ดูแลสุขภาพเหงือก",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture144.png",
    imageAlt: "ยาสีฟันเดนทิสเต้ รุ่น Ultra Sensitive"
  },

  {
    brand: "ยาสีฟันไฮเฮิร์บ",
    name: "รุ่น เดย์ แอนด์ ไนท์ แคร์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture161.png",
    imageAlt: "ยาสีฟันไฮเฮิร์บ รุ่น เดย์ แอนด์ ไนท์ แคร์"
  },

  {
    brand: "ยาสีฟันไฮเฮิร์บ",
    name: "รุ่น แอดวานซ์ กัม แคร์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture162.png",
    imageAlt: "ยาสีฟันไฮเฮิร์บ รุ่น แอดวานซ์ กัม แคร์"
  },

  {
    brand: "ยาสีฟันไฮเฮิร์บ",
    name: "รุ่น Premium Organic Care",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ลดการสะสมของแบคทีเรีย",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture163.png",
    imageAlt: "ยาสีฟันไฮเฮิร์บ รุ่น Premium Organic Care"
  },

  {
    brand: "ยาสีฟันออรัลเฮิร์บ",
    name: "รุ่น whitening",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ",
      "ทำให้ฟันขาว",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture165.png",
    imageAlt: "ยาสีฟันออรัลเฮิร์บ รุ่น whitening"
  },

  {
    brand: "ยาสีฟันกู๊ดเอจ",
    name: "รุ่น Sensitive Shield",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดอาการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture216.png",
    imageAlt: "ยาสีฟันกู๊ดเอจ รุ่น Sensitive Shield"
  },

  {
    brand: "ยาสีฟันกู๊ดเอจ",
    name: "รุ่น Hyper Salt",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture217.png",
    imageAlt: "ยาสีฟันกู๊ดเอจ รุ่น Hyper Salt"
  },

  {
    brand: "ยาสีฟันกู๊ดเอจ",
    name: "รุ่น Healthy Life Healthy World",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "เพิ่มความชุ่มชื้นในช่องปาก",
      "ไม่มีสาร SLS",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture218.png",
    imageAlt: "ยาสีฟันกู๊ดเอจ รุ่น Healthy Life Healthy World"
  },

  {
    brand: "ยาสีฟันเดลตาเมท",
    name: "รุ่น Peach Mint",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดอาการเสียวฟัน",
      "ไม่มีสาร SLS",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture287.png",
    imageAlt: "ยาสีฟันเดลตาเมท รุ่น Peach Mint"
  },

  {
    brand: "ยาสีฟันเดลตาเมท",
    name: "รุ่น Yusu Mint",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ไม่มีสาร SLS",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture288.png",
    imageAlt: "ยาสีฟันเดลตาเมท รุ่น Yusu Mint"
  },

  {
    brand: "ยาสีฟันบูม",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดอาการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture297.png",
    imageAlt: "ยาสีฟันบูม"
  },

  {
    brand: "ยาสีฟันออเดอร์สมาย",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture325.png",
    imageAlt: "ยาสีฟันออเดอร์สมาย"
  },

  {
    brand: "ยาสีฟันSis' s นมแพะ",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture360.png",
    imageAlt: "ยาสีฟันSis' s นมแพะ"
  },

  {
    brand: "ยาสีฟันขิง ขิง",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture366.png",
    imageAlt: "ยาสีฟันขิง ขิง"
  },

  {
    brand: "ยาสีฟันไวซรอย",
    name: "รุ่น Advanced Probiotic",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture374.png",
    imageAlt: "ยาสีฟันไวซรอย รุ่น Advanced Probiotic"
  },

  {
    brand: "ยาสีฟันKindee",
    name: "รุ่น Organic Fluoride 1500 ppm (Strawberry) Anti Plaque",
    fluoride: 1500,
    age: "6 ปีขึ้นไป",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture380.png",
    imageAlt: "ยาสีฟันKindee รุ่น Organic Fluoride 1500 ppm (Strawberry) Anti Plaque"
  },

  {
    brand: "ยาสีฟันKindee",
    name: "รุ่น Organic Fluoride 1500 ppm (Watermelon) Anti Plaque",
    fluoride: 1500,
    age: "6 ปีขึ้นไป",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture381.png",
    imageAlt: "ยาสีฟันKindee รุ่น Organic Fluoride 1500 ppm (Watermelon) Anti Plaque"
  },

  {
    brand: "ยาสีฟันยินตัน ออริจินัล",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟัันผุ",
      "ลดอาการเสียวฟัน",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture391.png",
    imageAlt: "ยาสีฟันยินตัน ออริจินัล"
  },

  {
    brand: "ยาสีฟันยินตัน สเปียร์มินต์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟัันผุ",
      "ลดอาการเสียวฟัน",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture392.png",
    imageAlt: "ยาสีฟันยินตัน สเปียร์มินต์"
  },

  {
    brand: "ยาสีฟันซอลล์ เสน่ห์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture396.png",
    imageAlt: "ยาสีฟันซอลล์ เสน่ห์"
  },

  {
    brand: "ยาสีฟันแฮร์วอล",
    name: "รุ่น Whitening Plus",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture404.png",
    imageAlt: "ยาสีฟันแฮร์วอล รุ่น Whitening Plus"
  },

  {
    brand: "ยาสีฟันด็อกเตอร์ เจ",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture413.png",
    imageAlt: "ยาสีฟันด็อกเตอร์ เจ"
  },

  {
    brand: "ยาสีฟันเอ็มเดนท์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture422.png",
    imageAlt: "ยาสีฟันเอ็มเดนท์"
  },

  {
    brand: "ยาสีฟันสมุนไพร Tenplus",
    name: "รุ่น ฟลูออไรด์",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture426.png",
    imageAlt: "ยาสีฟันสมุนไพร Tenplus รุ่น ฟลูออไรด์"
  },

  {
    brand: "ยาสีฟันอรุณ (Arunn)",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture443.png",
    imageAlt: "ยาสีฟันอรุณ (Arunn)"
  },

  {
    brand: "ยาสีฟันสมุนไพรAuraklin plus white",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture444.png",
    imageAlt: "ยาสีฟันสมุนไพรAuraklin plus white"
  },

  {
    brand: "ยาสีฟัน Ko Rich รุ่น Fluoride 1500 ppm",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture448.png",
    imageAlt: "ยาสีฟัน Ko Rich รุ่น Fluoride 1500 ppm"
  },

  {
    brand: "ยาสีฟัน Sparkle",
    name: "รุ่น instant white",
    fluoride: 1500,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture451.png",
    imageAlt: "ยาสีฟัน Sparkle รุ่น instant white"
  },

  {
    brand: "ยาสีฟันเวลเดนท์",
    name: "รุ่น Extreme Awake",
    fluoride: 1499,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture361.png",
    imageAlt: "ยาสีฟันเวลเดนท์ รุ่น Extreme Awake"
  },

  {
    brand: "ยาสีฟันคูฬเดนท์ (CUDent) สูตร Cooling Peppermint",
    fluoride: 1498,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture415.png",
    imageAlt: "ยาสีฟันคูฬเดนท์ (CUDent) สูตร Cooling Peppermint"
  },

  {
    brand: "ยาสีฟันกิฟฟารีน",
    name: "รุ่น ELDERLY NATURE CARE",
    fluoride: 1492,
    age: "ผู้สูงอายุ",
    props: [
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture177.png",
    imageAlt: "ยาสีฟันกิฟฟารีน รุ่น ELDERLY NATURE CARE"
  },

  {
    brand: "ยาสีฟันกิฟฟารีน",
    name: "รุ่น HEMP SEED OIL",
    fluoride: 1492,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture178.png",
    imageAlt: "ยาสีฟันกิฟฟารีน รุ่น HEMP SEED OIL"
  },

  {
    brand: "ยาสีฟันด็อกเตอร์พงศ์",
    name: "รุ่น 9X HERBAL PLUS FLUORIDE",
    fluoride: 1490,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture219.png",
    imageAlt: "ยาสีฟันด็อกเตอร์พงศ์ รุ่น 9X HERBAL PLUS FLUORIDE"
  },

  {
    brand: "ยาสีฟันด็อกเตอร์พงศ์",
    name: "รุ่น G.U.M.X. PROPOLIS PLUS FLUORIDE",
    fluoride: 1490,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture220.png",
    imageAlt: "ยาสีฟันด็อกเตอร์พงศ์ รุ่น G.U.M.X. PROPOLIS PLUS FLUORIDE"
  },

  {
    brand: "ยาสีฟันด็อกเตอร์พงศ์",
    name: "รุ่น ZURFACEX HYPERSENSITIVE CARE FLUORIDE",
    fluoride: 1490,
    age: "ไม่ระบุ",
    props: [
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture221.png",
    imageAlt: "ยาสีฟันด็อกเตอร์พงศ์ รุ่น ZURFACEX HYPERSENSITIVE CARE FLUORIDE"
  },

  {
    brand: "ยาสีฟันด็อกเตอร์พงศ์",
    name: "รุ่น BREATHX FLUORIDE",
    fluoride: 1490,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture222.png",
    imageAlt: "ยาสีฟันด็อกเตอร์พงศ์ รุ่น BREATHX FLUORIDE"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น ออริจินัล",
    fluoride: 1480,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture46.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น ออริจินัล"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น ไวท์ เอ็กซ์เพิร์ท",
    fluoride: 1480,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture48.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น ไวท์ เอ็กซ์เพิร์ท"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น ออร์โธ มายด์ แอนด์ แคร์",
    fluoride: 1480,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดอาการเสียวฟัน",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture61.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น ออร์โธ มายด์ แอนด์ แคร์"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น ออร์โธ แอคทีฟ",
    fluoride: 1480,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture62.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น ออร์โธ แอคทีฟ"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น กรีนที เบร็ธ เอ็กซ์เพิร์ท",
    fluoride: 1460,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture47.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น กรีนที เบร็ธ เอ็กซ์เพิร์ท"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น 40พลัส เฮอร์เบิลกัมแคร์",
    fluoride: 1460,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดอาการเสียวฟัน"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture58.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น 40พลัส เฮอร์เบิลกัมแคร์"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น 40พลัส เนเจอร์แคร์",
    fluoride: 1460,
    age: "อายุ 40 ปีขึ้นไป",
    props: [
      "ทำให้ฟันขาว",
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture59.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น 40พลัส เนเจอร์แคร์"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น ปัญจเวทสมุนไพร ดีท็อกซ์",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture19.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น ปัญจเวทสมุนไพร ดีท็อกซ์"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น ดีท็อกซ์ เซสตี้ ยูซุ",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture20.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น ดีท็อกซ์ เซสตี้ ยูซุ"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น สดชื่นเย็นซ่า",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture23.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น สดชื่นเย็นซ่า"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น รสยอดนิยม",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture24.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น รสยอดนิยม"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น คอนฟิเดนท์ สมายล์ BT21",
    fluoride: 1450,
    age: "ยาสีฟันสำหรับผู้ใหญ่",
    props: [
      "เพิ่มความสดชื่นมั่นใจ",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture27.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น คอนฟิเดนท์ สมายล์ BT21"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น โททอล ชาร์โคล ดีพ คลีน",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ",
      "ลดอาการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture36.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น โททอล ชาร์โคล ดีพ คลีน"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น โททอล ไวท์เทนนิ่ง",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ",
      "ลดอาการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture37.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น โททอล ไวท์เทนนิ่ง"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น โททอล โปรเฟสชั่นแนล คลีน เจล",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ",
      "ลดอาการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture38.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น โททอล โปรเฟสชั่นแนล คลีน เจล"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น โททอล โปรเฟสชั่นแนล คลีน ครีม",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ",
      "ลดการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture39.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น โททอล โปรเฟสชั่นแนล คลีน ครีม"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น โททอล แอดวานส์ เฟรช",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ลดอาการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture40.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น โททอล แอดวานส์ เฟรช"
  },

  {
    brand: "ยาสีฟันคอลเกต",
    name: "รุ่น โททอล เซนซิทีวิตี้ กัม เฮลต์",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ป้องกันฟันผุ",
      "ลดอาการเสียวฟัน",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture42.png",
    imageAlt: "ยาสีฟันคอลเกต รุ่น โททอล เซนซิทีวิตี้ กัม เฮลต์"
  },

  {
    brand: "ยาสีฟันใกล้ชิด",
    name: "รุ่น ดีพ แอคชั่น เรดฮอต",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture44.png",
    imageAlt: "ยาสีฟันใกล้ชิด รุ่น ดีพ แอคชั่น เรดฮอต"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น 40พลัส เซนซิทีฟ",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดอาการเสียวฟัน"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture56.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น 40พลัส เซนซิทีฟ"
  },

  {
    brand: "ยาสีฟันฟลูโอคารีล",
    name: "รุ่น 40พลัส ไวท์เทนนิ่ง",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ทำให้ฟันขาว",
      "ดูแลสุขภาพเหงือก",
      "ลดอาการเสียวฟัน"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture57.png",
    imageAlt: "ยาสีฟันฟลูโอคารีล รุ่น 40พลัส ไวท์เทนนิ่ง"
  },

  {
    brand: "ยาสีฟันเซ็นโซดายน์",
    name: "รุ่น เฮอร์เบิล มัลติ แคร์",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture123.png",
    imageAlt: "ยาสีฟันเซ็นโซดายน์ รุ่น เฮอร์เบิล มัลติ แคร์"
  },

  {
    brand: "ยาสีฟันเซ็นโซดายน์",
    name: "รุ่น เซ็นซิทิวิตี้ & กัม",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture128.png",
    imageAlt: "ยาสีฟันเซ็นโซดายน์ รุ่น เซ็นซิทิวิตี้ & กัม"
  },

  {
    brand: "ยาสีฟันเซ็นโซดายน์",
    name: "รุ่น คอมพลีท โพรเทคชั่น พลัส",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาวขึ้น",
      "ลดอาการเสียวฟัน",
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture130.png",
    imageAlt: "ยาสีฟันเซ็นโซดายน์ รุ่น คอมพลีท โพรเทคชั่น พลัส"
  },

  {
    brand: "ยาสีฟันออรัลบี",
    name: "รุ่น Gum and Enamel  (สูตรป้องกันฟันผุ)",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture231.png",
    imageAlt: "ยาสีฟันออรัลบี รุ่น Gum and Enamel  (สูตรป้องกันฟันผุ)"
  },

  {
    brand: "ยาสีฟันออรัลบี",
    name: "รุ่น Gum and Enamel (สูตรสะอาดสดชื่น)",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture232.png",
    imageAlt: "ยาสีฟันออรัลบี รุ่น Gum and Enamel (สูตรสะอาดสดชื่น)"
  },

  {
    brand: "ยาสีฟันออรัลบี",
    name: "รุ่น Gum and Enamel (สูตรฟันขาว)",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ลดการสะสมของแบคทีเรีย",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture233.png",
    imageAlt: "ยาสีฟันออรัลบี รุ่น Gum and Enamel (สูตรฟันขาว)"
  },

  {
    brand: "ยาสีฟันออรัลบี",
    name: "รุ่น 3D White Fast White (Fortifying Mineral)",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture235.png",
    imageAlt: "ยาสีฟันออรัลบี รุ่น 3D White Fast White (Fortifying Mineral)"
  },

  {
    brand: "ยาสีฟัน CURAPROX",
    name: "รุ่น enzycal 1450",
    fluoride: 1450,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ลดอาการเสียวฟัน",
      "ลดการสะสมของแบคทีเรีย",
      "ไม่มีสาร SLS"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture435.png",
    imageAlt: "ยาสีฟัน CURAPROX รุ่น enzycal 1450"
  },

  {
    brand: "ยาสีฟันพาโรดอนแทกซ์",
    name: "รุ่น ฟลูออไรด์",
    fluoride: 1400,
    age: "ไม่ระบุ",
    props: [
      "ป้องกันฟันผุ",
      "ดูแลสุขภาพเหงือก",
      "ลดการสะสมของแบคทีเรีย"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture108.png",
    imageAlt: "ยาสีฟันพาโรดอนแทกซ์ รุ่น  ฟลูออไรด์"
  },

  {
    brand: "ยาสีฟันพาโรดอนแทกซ์",
    name: "รุ่น คอมพลีท โพรเทคชั่น",
    fluoride: 1400,
    age: "ไม่ระบุ",
    props: [
      "ทำให้ฟันขาว",
      "ดูแลสุขภาพเหงือก",
      "ป้องกันฟันผุ"
    ],
    image: "https://raw.githubusercontent.com/dental-anamai/toothpaste-anamai/e216355abfa785c574b00a9555cdc9802969e938/public/toothpaste-images/Picture109.png",
    imageAlt: "ยาสีฟันพาโรดอนแทกซ์ รุ่น คอมพลีท โพรเทคชั่น"
  }

];
