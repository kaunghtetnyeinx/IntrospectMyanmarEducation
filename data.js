/*
  ================================================================
  EDIT THIS FILE to update Partner Universities and Our Students.
  ================================================================

  - PARTNERS: only list institutions you have a confirmed partnership with.
  - STUDENTS: only list students who agreed to have their name shown.
  The chart and totals on the website update automatically from this file.
*/

const PARTNERS = [
  // logo: path to an image in images/logos/ (leave "" to show initials instead)
  { name: "INTI International University", location: "Nilai, Negeri Sembilan", type: "Private University", logo: "images/logos/inti.png" },
  { name: "UCSI University", location: "Kuala Lumpur", type: "Private University", logo: "images/logos/ucsi.png" },
  { name: "Asia Pacific University (APU)", location: "Kuala Lumpur", type: "Private University", logo: "images/logos/apu.png" },
  { name: "SEGi University", location: "Kota Damansara, Selangor", type: "Private University", logo: "images/logos/segi.png" },
  { name: "Xiamen University Malaysia", location: "Sepang, Selangor", type: "International Branch Campus", logo: "images/logos/xiamen.png" },
  { name: "UNITAR International University", location: "Kelana Jaya, Selangor", type: "Private University", logo: "images/logos/unitar.svg" },
  { name: "City University Malaysia", location: "Petaling Jaya, Selangor", type: "Private University", logo: "images/logos/city.png" },
  { name: "Management & Science University (MSU)", location: "Shah Alam, Selangor", type: "Private University", logo: "images/logos/msu.png" },
  { name: "Universiti Tunku Abdul Rahman (UTAR)", location: "Kampar, Perak & Sungai Long, Selangor", type: "Private University", logo: "images/logos/utar.jpg" },
];

// Students we've helped, grouped by university.
// "university" must match a name in PARTNERS above (that's where the logo comes from).
// "short" is the label shown on the chart.
const STUDENTS = [
  {
    university: "UCSI University",
    short: "UCSI",
    students: [
      "Lay Pyay Oo", "Hein Min Soe", "Kyal Sin Hein", "Yan Naing Tun", "Min Nanda Aung",
      "Bawk Seng", "Sut Len Raw", "Aung Paing Tun", "Esther Hmwe", "Timmy Cin Za Mung",
      "Suyaib Hassan", "Nan Win Lea Myine", "Aung Zay Thu",
      "Lahpai Zau Tawn", "Sai Min Thant",
    ],
  },
  {
    university: "INTI International University",
    short: "INTI",
    students: ["Shwe Sin Phyo", "Khine Wai Aung"],
  },
  {
    university: "City University Malaysia",
    short: "City University",
    students: ["Zin Htet Thuya", "Htun Htun Win", "Htet Su Aung", "Ei Phyu Phyu Phway"],
  },
  {
    university: "UNITAR International University",
    short: "UNITAR",
    students: ["Swamm Htet Hlaing"],
  },
  {
    university: "Asia Pacific University (APU)",
    short: "APU",
    students: ["Khaing Khant Myint Mo", "Hnin Ei Wai"],
  },
];
