import { SubjectCategory, RefinementPrompt } from '../types';

export const TRAINER_DEMO_PROMPT = `Bina satu simulator pembelajaran interaktif untuk subjek Sains berkaitan topik Litar Elektrik Lengkap.

Simulator ini digunakan oleh pelajar untuk membantu mereka memahami bagaimana litar elektrik lengkap berfungsi melalui aktiviti interaktif.

Dalam simulator, pelajar perlu menyambungkan bateri, suis, wayar dan mentol. Apabila suis ditutup dan litar lengkap, mentol akan menyala secara visual dengan animasi arus elektrik yang mengalir. Pelajar juga boleh menambah rintangan atau bateri tambahan untuk melihat perubahan kecerahan mentol.

Gunakan reka bentuk yang mudah, menarik dan mesra pelajar.

Pastikan terdapat arahan yang jelas, interaksi yang mudah digunakan dan maklum balas kepada pelajar selepas mereka melakukan sesuatu tindakan.

Hasilkan simulator yang boleh digunakan terus dalam Gemini Canvas.`;

export const REFINEMENT_PROMPTS: RefinementPrompt[] = [
  {
    id: 'reset',
    title: 'TAMBAH RESET',
    icon: '➕',
    prompt: 'Tambah satu butang Reset supaya pengguna boleh memulakan semula simulator.',
    description: 'Kembalikan simulator ke keadaan asal dengan satu klik.',
  },
  {
    id: 'design',
    title: 'CANTIKKAN DESIGN',
    icon: '🎨',
    prompt: 'Perbaiki reka bentuk simulator supaya lebih menarik, kemas dan sesuai untuk pelajar.',
    description: 'Tingkatkan rupa visual, warna dan susun atur elemen.',
  },
  {
    id: 'feedback',
    title: 'TAMBAH FEEDBACK',
    icon: '💬',
    prompt: 'Berikan maklum balas apabila pelajar membuat tindakan yang betul atau salah.',
    description: 'Pemberitahuan audio/visual dan mesej bimbingan serta-merta.',
  },
  {
    id: 'mudahkan',
    title: 'MUDAHKAN',
    icon: '👦',
    prompt: 'Permudahkan arahan dan interaksi supaya lebih mudah digunakan oleh pelajar.',
    description: 'Kurangkan kekeliruan dengan teks ringkas dan butang yang lebih jelas.',
  },
];

export const QUICK_IDEA_CATEGORIES: SubjectCategory[] = [
  {
    id: 'sains',
    label: 'Sains',
    icon: '🔬',
    ideas: [
      {
        id: 'sains-1',
        name: 'Simulator Litar Elektrik',
        subjek: 'Sains',
        topik: 'Litar Elektrik Lengkap',
        aktiviti: 'Menyambungkan komponen suis, bateri dan mentol untuk melihat aliran arus elektrik dan mentol menyala.',
      },
      {
        id: 'sains-2',
        name: 'Simulator Sistem Suria',
        subjek: 'Sains',
        topik: 'Sistem Suria & Peredaran Planet',
        aktiviti: 'Menekan dan mengubah kelajuan orbit planet mengelilingi matahari serta melihat fakta setiap planet.',
      },
      {
        id: 'sains-3',
        name: 'Simulator Fotosintesis',
        subjek: 'Sains',
        topik: 'Proses Fotosintesis Tumbuhan',
        aktiviti: 'Mengubah tahap cahaya matahari, air dan karbon dioksida untuk melihat kadar penghasilan oksigen dan glukosa.',
      },
    ],
  },
  {
    id: 'matematik',
    label: 'Matematik',
    icon: '🔢',
    ideas: [
      {
        id: 'math-1',
        name: 'Simulator Pecahan',
        subjek: 'Matematik',
        topik: 'Konsep Pecahan & Bahagian',
        aktiviti: 'Memotong kek/pizza secara interaktif dan memadankan nilai pecahan dengan visual bahagian.',
      },
      {
        id: 'math-2',
        name: 'Simulator Sudut',
        subjek: 'Matematik',
        topik: 'Sudut Tirus, Tegak & Cakah',
        aktiviti: 'Memutar jarum sudut dan menggunakan protraktor interaktif untuk mengukur darjah sudut.',
      },
      {
        id: 'math-3',
        name: 'Simulator Graf',
        subjek: 'Matematik',
        topik: 'Graf Garis Lurus (y = mx + c)',
        aktiviti: 'Menggeser nilai kecerunan (m) dan pintasan-y (c) untuk melihat garisan graf berubah secara langsung.',
      },
    ],
  },
  {
    id: 'sejarah',
    label: 'Sejarah',
    icon: '🌏',
    ideas: [
      {
        id: 'sej-1',
        name: 'Timeline Kemerdekaan Malaysia',
        subjek: 'Sejarah',
        topik: 'Kronologi Kemerdekaan 1957',
        aktiviti: 'Menggeser garis masa dari tahun 1945 hingga 1957 untuk melihat peristiwa penting menuju kemerdekaan.',
      },
      {
        id: 'sej-2',
        name: 'Padankan Tokoh Kemerdekaan',
        subjek: 'Sejarah',
        topik: 'Tokoh Pejuang Kemerdekaan Negara',
        aktiviti: 'Menarik dan meletakkan (drag & drop) gambar tokoh kepada sumbangan bersejarah mereka.',
      },
      {
        id: 'sej-3',
        name: 'Susun Peristiwa Sejarah',
        subjek: 'Sejarah',
        topik: 'Zaman Kesultanan Melayu Melaka',
        aktiviti: 'Menyusun kad peristiwa mengikut urutan masa yang betul dengan skor segera.',
      },
    ],
  },
  {
    id: 'teknologi',
    label: 'Teknologi',
    icon: '💻',
    ideas: [
      {
        id: 'tek-1',
        name: 'Simulator Phishing',
        subjek: 'Teknologi Maklumat',
        topik: 'Keselamatan Siber & Pengesanan Phishing',
        aktiviti: 'Menganalisis contoh emel dan URL mencurigakan untuk menentukan sama ada ia selamat atau ancaman phishing.',
      },
      {
        id: 'tek-2',
        name: 'Simulator Rangkaian Komputer',
        subjek: 'Sains Komputer',
        topik: 'Topologi Rangkaian (Bintang, Cincin, Bas)',
        aktiviti: 'Menyambungkan nod komputer ke router/switch dan menguji penghantaran paket data.',
      },
      {
        id: 'tek-3',
        name: 'Simulator Komponen Komputer',
        subjek: 'Asas Sains Komputer',
        topik: 'Perkakasan Komputer (CPU, RAM, GPU, Storan)',
        aktiviti: 'Memasang komponen perkakasan ke atas motherboard maya mengikut slot yang betul.',
      },
    ],
  },
  {
    id: 'bahasa',
    label: 'Bahasa',
    icon: '🔤',
    ideas: [
      {
        id: 'bhs-1',
        name: 'Sentence Builder',
        subjek: 'Bahasa Melayu',
        topik: 'Struktur Ayat (Subjek + Predikat)',
        aktiviti: 'Menyusun blok perkataan menjadi ayat yang gramatis mengikut pola ayat dasar.',
      },
      {
        id: 'bhs-2',
        name: 'Padankan Perkataan',
        subjek: 'Bahasa Melayu',
        topik: 'Sinonim & Antonim Perkataan',
        aktiviti: 'Memadankan pasangan perkataan seerti atau berlawan dengan kad flip interaktif.',
      },
      {
        id: 'bhs-3',
        name: 'Simulator Tatabahasa',
        subjek: 'Bahasa Melayu',
        topik: 'Penggunaan Kata Sendi Nama & Imbuhan',
        aktiviti: 'Memilih imbuhan yang tepat untuk melengkapkan perenggan cerita interaktif.',
      },
    ],
  },
  {
    id: 'tvet',
    label: 'TVET',
    icon: '🔧',
    ideas: [
      {
        id: 'tvet-1',
        name: 'Simulator Keselamatan Bengkel',
        subjek: 'Reka Bentuk & Teknologi (TVET)',
        topik: 'Amalan Keselamatan & PPE Bengkel',
        aktiviti: 'Memilih pakaian keselamatan (PPE) yang betul sebelum memasuki zon kerja berisiko.',
      },
      {
        id: 'tvet-2',
        name: 'Simulator Proses Kerja',
        subjek: 'Teknologi Mekanikal / Kejuruteraan',
        topik: 'Proses Kerja Kimpalan & Pemotongan',
        aktiviti: 'Mengikut urutan langkah kerja standard (SOP) yang selamat dengan petunjuk langkah demi langkah.',
      },
      {
        id: 'tvet-3',
        name: 'Simulator Troubleshooting',
        subjek: 'Teknologi Elektrik / Elektronik',
        topik: 'Penyelesaian Masalah Litar Rusak',
        aktiviti: 'Menggunakan multimeter maya untuk mengesan punca kerosakan pada komponen litar.',
      },
    ],
  },
];
