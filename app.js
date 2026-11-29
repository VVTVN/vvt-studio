/**
 * LINGUAVERSE 3D® — GAMIFIED 3D ENGLISH LEARNING ENGINE (`app.js`)
 * Combines Unseen Studio's WebGL Waterfall & Shaders with an interactive 3D English Learning World:
 * 1. Tab 01 (Sảnh Chủ Đề 3D): 8 Interactive 3D Waterfall Mission Decks (`z=1000` verbatim `Ts`/`Ss` shaders)
 * 2. Tab 02 (Phòng Săn Từ 3D): Full 3D Cozy Studio Room with 8 Raycast-Clickable 3D Objects, Free 360° OrbitControls,
 *    Live 3D Treasure Hunt Quest (+50 XP), and Native US/UK Web Speech API Pronunciation (`speechSynthesis`)
 * 3. Tab 03 (Đấu Trường Phản Xạ): Vocabulary Speed Quiz (+30 XP) & Sentence Scramble Builder (+60 XP) over 3D Peel Cards
 */

(() => {
  'use strict';

  /* ==========================================================================
     1. 8 CHỦ ĐỀ HỌC TIẾNG ANH 3D (MISSION DECKS FOR WATERFALL VIEW)
     ========================================================================== */
  const ENGLISH_MISSIONS = [
    {
      id: '01',
      title: 'Cyber Café & Workspace',
      subtitle: 'Giao Tiếp Quán Cà Phê & Làm Việc Từ Xa • A2–B1',
      category: 'daily',
      level: 'LEVEL A2–B1',
      wordsCount: '24 Words & Phrases',
      featuredWords: ['Espresso /eˈspres.oʊ/', 'Barista /bəˈriː.stə/', 'Freelancer /ˈfriː.læn.sɚ/'],
      palette: ['#1e1815', '#d98a5b', '#fff3e6', '#4a3123'],
      iconType: 'cafe'
    },
    {
      id: '02',
      title: 'Cozy 3D Studio & Home',
      subtitle: 'Từ Vựng Đồ Vật Trong Phòng 3D • A2–B1',
      category: 'room3d',
      level: 'LEVEL A2–B1',
      wordsCount: '30 Objects in 3D',
      featuredWords: ['Bookshelf /ˈbʊk.ʃelf/', 'Armchair /ˈɑːrm.tʃer/', 'Houseplant /ˈhaʊs.plænt/'],
      palette: ['#192420', '#7ab598', '#edf7f2', '#2d473d'],
      iconType: 'room'
    },
    {
      id: '03',
      title: 'Airport & Global Travel',
      subtitle: 'Tiếng Anh Sân Bay, Hải Quan & Du Lịch • B1–B2',
      category: 'daily',
      level: 'LEVEL B1–B2',
      wordsCount: '28 Travel Patterns',
      featuredWords: ['Boarding pass /ˈbɔːr.dɪŋ ˌpæs/', 'Itinerary /aɪˈtɪn.ə.rer.i/', 'Luggage /ˈlʌɡ.ɪdʒ/'],
      palette: ['#171e2b', '#6b9ed9', '#ebf3fc', '#2c3e59'],
      iconType: 'travel'
    },
    {
      id: '04',
      title: 'Tech Startup & Coding',
      subtitle: 'Tiếng Anh Công Nghệ, AI & Họp Dự Án • B2',
      category: 'room3d',
      level: 'LEVEL B2',
      wordsCount: '32 Tech Terms',
      featuredWords: ['Prototype /ˈproʊ.t̬ə.taɪp/', 'Deployment /dɪˈplɔɪ.mənt/', 'Deadline /ˈded.laɪn/'],
      palette: ['#1d192b', '#a87ed9', '#f4edfc', '#3d315c'],
      iconType: 'tech'
    },
    {
      id: '05',
      title: 'Street Food & Culinary',
      subtitle: 'Gọi Món, Hương Vị & Ẩm Thực Quốc Tế • B1',
      category: 'daily',
      level: 'LEVEL B1',
      wordsCount: '26 Food Words',
      featuredWords: ['Appetizer /ˈæp.ə.taɪ.zɚ/', 'Ingredient /ɪnˈɡriː.di.ənt/', 'Savory /ˈseɪ.vɚ.i/'],
      palette: ['#2b1915', '#e07253', '#fceee9', '#662d1f'],
      iconType: 'food'
    },
    {
      id: '06',
      title: 'Architecture & Interior',
      subtitle: 'Không Gian, Ánh Sáng & Thiết Kế Nội Thất • B2',
      category: 'room3d',
      level: 'LEVEL B2',
      wordsCount: '22 Design Words',
      featuredWords: ['Minimalist /ˈmɪn.ə.məl.ɪst/', 'Aesthetic /esˈθet̬.ɪk/', 'Chandelier /ˌʃæn.dəˈlɪr/'],
      palette: ['#242019', '#c9a65b', '#faf4e8', '#544832'],
      iconType: 'arch'
    },
    {
      id: '07',
      title: 'Native Idioms & Slang',
      subtitle: 'Thành Ngữ Giao Tiếp Tự Nhiên Như Bản Xứ • B2–C1',
      category: 'idioms',
      level: 'LEVEL B2–C1',
      wordsCount: '20 Core Idioms',
      featuredWords: ['Break the ice', 'Piece of cake', 'Hit the books'],
      palette: ['#172626', '#5ec2b7', '#e8faf8', '#29524d'],
      iconType: 'idiom'
    },
    {
      id: '08',
      title: 'IELTS Speaking Mastery',
      subtitle: 'Từ Vựng Ăn Điểm Band 7.5+ & Collocations • C1',
      category: 'idioms',
      level: 'BAND 7.5–8.5',
      wordsCount: '35 Academic Words',
      featuredWords: ['Indispensable /ˌɪn.dɪˈspen.sə.bəl/', 'Ubiquitous /juːˈbɪk.wə.t̬əs/', 'Eloquent /ˈel.ə.kwənt/'],
      palette: ['#261720', '#d96b98', '#fcebf2', '#59293e'],
      iconType: 'ielts'
    }
  ];

  /* ==========================================================================
     2. 8 ĐỒ VẬT 3D TRONG PHÒNG SĂN TỪ (`3D WORD HUNTER ROOM` OBJECTS)
     ========================================================================== */
  const ROOM_3D_VOCAB_OBJECTS = [
    {
      index: 0,
      word: 'Espresso',
      ipa: '/eˈspres.oʊ/ • Danh từ (Noun)',
      category: 'OBJECT #01 • COFFEE & WORKSPACE',
      meaning: 'Cà phê Espresso đậm đặc (pha bằng áp suất nước nóng, thường uống trong tách nhỏ)',
      exampleEn: 'I always start my morning coding session with a hot double espresso.',
      exampleVi: 'Tôi luôn bắt đầu buổi sáng lập trình bằng một tách espresso kép nóng hổi.',
      questClueVi: 'Một tách cà phê nóng màu đỏ cam đang đặt trên mặt bàn làm việc bằng gỗ',
      questClueEn: 'Find the hot cup of espresso on the wooden desk.',
      pos3D: new THREE.Vector3(-75, 12, 48),
      camPos: new THREE.Vector3(-180, 320, 620),
      camTarget: new THREE.Vector3(-50, 0, 30)
    },
    {
      index: 1,
      word: 'Laptop',
      ipa: '/ˈlæp.tɑːp/ • Danh từ (Noun)',
      category: 'OBJECT #02 • TECHNOLOGY & WORK',
      meaning: 'Máy tính xách tay cá nhân dùng để làm việc và học tập di động',
      exampleEn: 'She opened her laptop at the café to finish the 3D website prototype.',
      exampleVi: 'Cô ấy mở máy tính xách tay ở quán cà phê để hoàn thiện bản mẫu trang web 3D.',
      questClueVi: 'Chiếc máy tính xách tay đang mở màn hình phát sáng xanh trên bàn làm việc',
      questClueEn: 'Click on the open laptop with a glowing screen on the desk.',
      pos3D: new THREE.Vector3(18, 28, 18),
      camPos: new THREE.Vector3(120, 360, 650),
      camTarget: new THREE.Vector3(15, 10, 10)
    },
    {
      index: 2,
      word: 'Desk Lamp',
      ipa: '/ˈdesk ˌlæmp/ • Cụm danh từ (Noun)',
      category: 'OBJECT #03 • LIGHTING & INTERIOR',
      meaning: 'Đèn bàn học / đèn làm việc có cần điều chỉnh góc chiếu sáng',
      exampleEn: 'Turn on the warm desk lamp so you do not strain your eyes while reading.',
      exampleVi: 'Hãy bật chiếc đèn bàn ánh sáng ấm lên để không bị mỏi mắt khi đọc sách.',
      questClueVi: 'Chiếc đèn bàn cổ ngỗng màu vàng đồng đang tỏa sáng ở góc bàn làm việc',
      questClueEn: 'Find the golden desk lamp shining on the corner of the desk.',
      pos3D: new THREE.Vector3(112, 68, -15),
      camPos: new THREE.Vector3(340, 380, 660),
      camTarget: new THREE.Vector3(85, 35, -10)
    },
    {
      index: 3,
      word: 'Bookshelf',
      ipa: '/ˈbʊk.ʃelf/ • Danh từ (Noun)',
      category: 'OBJECT #04 • FURNITURE & STUDY',
      meaning: 'Giá sách / kệ sách nhiều tầng để trưng bày sách và đồ trang trí',
      exampleEn: 'His wooden bookshelf is filled with English novels and design magazines.',
      exampleVi: 'Chiếc kệ sách gỗ của anh ấy xếp đầy tiểu thuyết tiếng Anh và tạp chí thiết kế.',
      questClueVi: 'Chiếc kệ sách gỗ cao nhiều tầng xếp đầy những cuốn sách đủ màu sắc sát tường',
      questClueEn: 'Locate the tall wooden bookshelf filled with colorful books.',
      pos3D: new THREE.Vector3(-215, 125, -145),
      camPos: new THREE.Vector3(-420, 360, 780),
      camTarget: new THREE.Vector3(-180, 75, -110)
    },
    {
      index: 4,
      word: 'Armchair',
      ipa: '/ˈɑːrm.tʃer/ • Danh từ (Noun)',
      category: 'OBJECT #05 • LIVING ROOM COMFORT',
      meaning: 'Ghế bành bọc nệm êm ái có tay vịn hai bên để ngồi đọc sách, thư giãn',
      exampleEn: 'After two hours of studying vocabulary, I relaxed in the cozy green armchair.',
      exampleVi: 'Sau hai tiếng học từ vựng, tôi ngả lưng thư giãn trên chiếc ghế bành màu xanh êm ái.',
      questClueVi: 'Chiếc ghế bành sofa nệm màu xanh cổ vịt có gối tựa hồng ở bên phải căn phòng',
      questClueEn: 'Click on the cozy teal armchair with a pastel cushion.',
      pos3D: new THREE.Vector3(215, -10, 75),
      camPos: new THREE.Vector3(580, 340, 780),
      camTarget: new THREE.Vector3(180, -15, 55)
    },
    {
      index: 5,
      word: 'Houseplant',
      ipa: '/ˈhaʊs.plænt/ • Danh từ (Noun)',
      category: 'OBJECT #06 • NATURE & DECOR',
      meaning: 'Cây cảnh trồng trong chậu đặt trong nhà giúp thanh lọc không khí',
      exampleEn: 'A lush green houseplant brings fresh energy to a minimalist workspace.',
      exampleVi: 'Một chậu cây cảnh xanh mướt mang lại nguồn năng lượng tươi mới cho góc làm việc tối giản.',
      questClueVi: 'Chậu cây cảnh lá xanh tươi tốt đặt trong chậu gốm đất nung ở góc phòng',
      questClueEn: 'Find the green potted houseplant in the terracotta pot.',
      pos3D: new THREE.Vector3(205, 65, -135),
      camPos: new THREE.Vector3(540, 380, 740),
      camTarget: new THREE.Vector3(175, 35, -100)
    },
    {
      index: 6,
      word: 'Wall Clock',
      ipa: '/ˈwɔːl ˌklɑːk/ • Cụm danh từ (Noun)',
      category: 'OBJECT #07 • TIME & ROUTINE',
      meaning: 'Đồng hồ treo tường dùng để theo dõi thời gian học tập và làm việc',
      exampleEn: 'Glancing at the wall clock, he realized it was already midnight.',
      exampleVi: 'Liếc nhìn chiếc đồng hồ treo tường, anh ấy nhận ra đã nửa đêm rồi.',
      questClueVi: 'Chiếc đồng hồ hình tròn treo cao trên bức tường phía sau bàn làm việc',
      questClueEn: 'Find the round wall clock hanging high on the back wall.',
      pos3D: new THREE.Vector3(15, 225, -182),
      camPos: new THREE.Vector3(60, 460, 780),
      camTarget: new THREE.Vector3(15, 195, -140)
    },
    {
      index: 7,
      word: 'Acoustic Guitar',
      ipa: '/əˌkuː.stɪk ɡɪˈtɑːr/ • Cụm danh từ (Noun)',
      category: 'OBJECT #08 • MUSIC & HOBBIES',
      meaning: 'Đàn ghi-ta thùng bằng gỗ dùng để đệm hát mộc mạc',
      exampleEn: 'Learning English through songs on an acoustic guitar is both fun and effective.',
      exampleVi: 'Học tiếng Anh qua các bài hát đệm bằng đàn ghi-ta gỗ vừa vui vừa hiệu quả.',
      questClueVi: 'Cây đàn ghi-ta thùng bằng gỗ nâu đang dựng nghiêng ở phía bên trái bàn làm việc',
      questClueEn: 'Click on the wooden acoustic guitar leaning near the bookshelf.',
      pos3D: new THREE.Vector3(-195, -15, 85),
      camPos: new THREE.Vector3(-560, 290, 760),
      camTarget: new THREE.Vector3(-175, -20, 65)
    }
  ];

  /* ==========================================================================
     3. NGÂN HÀNG CÂU HỎI ĐẤU TRƯỜNG PHẢN XẠ & GHÉP CÂU (ARENA QUIZ & SCRAMBLE)
     ========================================================================== */
  const QUIZ_QUESTIONS = [
    {
      topic: 'MISSION #01 • TECH STARTUP & WORKSPACE',
      wordToSpeak: 'Prototype',
      promptVi: 'Từ nào có nghĩa là: <em>"Bản nguyên mẫu thử nghiệm đầu tiên của một sản phẩm"</em>?',
      correctIndex: 0,
      explanation: 'Prototype (/ˈproʊ.t̬ə.taɪp/) = Bản mẫu thử nghiệm đầu tiên trước khi sản xuất hàng loạt.',
      options: [
        { word: 'Prototype', ipa: '/ˈproʊ.t̬ə.taɪp/' },
        { word: 'Deadline', ipa: '/ˈded.laɪn/' },
        { word: 'Receipt', ipa: '/rɪˈsiːt/' },
        { word: 'Turbulence', ipa: '/ˈtɝː.bjə.ləns/' }
      ]
    },
    {
      topic: 'MISSION #02 • AIRPORT & GLOBAL TRAVEL',
      wordToSpeak: 'Itinerary',
      promptVi: 'Khi đi du lịch nước ngoài, <em>"Lịch trình chi tiết các điểm đến và chuyến bay"</em> gọi là gì?',
      correctIndex: 1,
      explanation: 'Itinerary (/aɪˈtɪn.ə.rer.i/) = Lịch trình chi tiết của một chuyến đi.',
      options: [
        { word: 'Luggage', ipa: '/ˈlʌɡ.ɪdʒ/' },
        { word: 'Itinerary', ipa: '/aɪˈtɪn.ə.rer.i/' },
        { word: 'Bargain', ipa: '/ˈbɑːr.ɡɪn/' },
        { word: 'Prescription', ipa: '/prɪˈskrɪp.ʃən/' }
      ]
    },
    {
      topic: 'MISSION #03 • NATIVE IDIOMS & SPEAKING',
      wordToSpeak: 'Break the ice',
      promptVi: 'Thành ngữ nào dùng để chỉ việc <em>"Phá vỡ sự ngại ngùng ban đầu khi mới gặp nhau"</em>?',
      correctIndex: 2,
      explanation: '"Break the ice" = Bắt chuyện làm quen để xóa tan bầu không khí ngại ngùng ban đầu.',
      options: [
        { word: 'Hit the books', ipa: 'Học bài chăm chỉ' },
        { word: 'Piece of cake', ipa: 'Dễ như ăn kẹo' },
        { word: 'Break the ice', ipa: 'Phá tan sự ngại ngùng' },
        { word: 'Under the weather', ipa: 'Cảm thấy không khỏe' }
      ]
    },
    {
      topic: 'MISSION #04 • IELTS BAND 8.0 VOCABULARY',
      wordToSpeak: 'Indispensable',
      promptVi: 'Tính từ học thuật nào đồng nghĩa với <em>"Cực kỳ thiết yếu, không thể thiếu được"</em>?',
      correctIndex: 3,
      explanation: 'Indispensable (/ˌɪn.dɪˈspen.sə.bəl/) = Rất quan trọng, không thể thiếu được (ăn điểm lớn trong IELTS Writing).',
      options: [
        { word: 'Temporary', ipa: '/ˈtem.pə.rer.i/' },
        { word: 'Optional', ipa: '/ˈɑːp.ʃən.əl/' },
        { word: 'Fragile', ipa: '/ˈfrædʒ.əl/' },
        { word: 'Indispensable', ipa: '/ˌɪn.dɪˈspen.sə.bəl/' }
      ]
    },
    {
      topic: 'MISSION #05 • STREET FOOD & CULINARY',
      wordToSpeak: 'Appetizer',
      promptVi: 'Trong nhà hàng Âu – Mỹ, <em>"Món khai vị ăn nhẹ trước bữa chính"</em> được gọi là gì?',
      correctIndex: 0,
      explanation: 'Appetizer (/ˈæp.ə.taɪ.zɚ/) = Món khai vị kích thích vị giác ở đầu bữa ăn.',
      options: [
        { word: 'Appetizer', ipa: '/ˈæp.ə.taɪ.zɚ/' },
        { word: 'Beverage', ipa: '/ˈbev.ər.ɪdʒ/' },
        { word: 'Leftovers', ipa: '/ˈleftˌoʊ.vɚz/' },
        { word: 'Cutlery', ipa: '/ˈkʌt.lɚ.i/' }
      ]
    },
    {
      topic: 'MISSION #06 • COZY 3D STUDIO & HOME',
      wordToSpeak: 'Minimalist',
      promptVi: 'Phong cách thiết kế căn phòng <em>"Tối giản, tinh gọn, không bày biện rườm rà"</em> gọi là gì?',
      correctIndex: 1,
      explanation: 'Minimalist (/ˈmɪn.ə.məl.ɪst/) = Phong cách tối giản, tập trung vào công năng và không gian thoáng đãng.',
      options: [
        { word: 'Crowded', ipa: '/ˈkraʊ.dɪd/' },
        { word: 'Minimalist', ipa: '/ˈmɪn.ə.məl.ɪst/' },
        { word: 'Exhausted', ipa: '/ɪɡˈzɔː.stɪd/' },
        { word: 'Artificial', ipa: '/ˌɑːr.t̬əˈfɪʃ.əl/' }
      ]
    }
  ];

  const SCRAMBLE_SENTENCES = [
    {
      vi: '"Tôi luôn bắt đầu buổi sáng bằng một tách cà phê đậm đặc."',
      words: ['I', 'always', 'start', 'my', 'morning', 'with', 'a', 'strong', 'espresso.'],
      fullEn: 'I always start my morning with a strong espresso.'
    },
    {
      vi: '"Học tiếng Anh qua không gian 3D tương tác vừa vui vừa hiệu quả."',
      words: ['Learning', 'English', 'in', 'an', 'interactive', '3D', 'world', 'is', 'effective.'],
      fullEn: 'Learning English in an interactive 3D world is effective.'
    },
    {
      vi: '"Cô ấy mở máy tính xách tay ở quán cà phê để hoàn thành dự án."',
      words: ['She', 'opened', 'her', 'laptop', 'at', 'the', 'café', 'to', 'finish', 'the', 'project.'],
      fullEn: 'She opened her laptop at the café to finish the project.'
    },
    {
      vi: '"Bạn có thể làm ơn chỉ cho tôi cổng lên máy bay ở đâu không?"',
      words: ['Could', 'you', 'please', 'tell', 'me', 'where', 'the', 'boarding', 'gate', 'is?'],
      fullEn: 'Could you please tell me where the boarding gate is?'
    }
  ];

  /* ==========================================================================
     4. PROCEDURAL 3D MISSION CARD ARTWORK & LABEL CANVAS GENERATOR
     ========================================================================== */
  function createMissionCardTexture(mission, index) {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');
    const [bgDark, accent, light, midTone] = mission.palette;

    // 1. Rich multi-stop backdrop gradient
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, bgDark);
    grad.addColorStop(0.55, midTone);
    grad.addColorStop(1, bgDark);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 2. Soft glowing orb in the center-right
    const rad = ctx.createRadialGradient(
      canvas.width * 0.62,
      canvas.height * 0.42,
      20,
      canvas.width * 0.62,
      canvas.height * 0.42,
      410
    );
    rad.addColorStop(0, light);
    rad.addColorStop(0.35, accent);
    rad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // 3. Draw 3D Isometric / Thematic Illustration on the right side
    ctx.save();
    ctx.translate(canvas.width * 0.64, canvas.height * 0.44);

    if (mission.iconType === 'cafe' || mission.iconType === 'food') {
      // Stylized 3D Coffee Cup & Steam Waves
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.beginPath();
      ctx.ellipse(0, 75, 135, 36, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = light;
      ctx.beginPath();
      ctx.roundRect(-78, -45, 156, 115, [12, 12, 65, 65]);
      ctx.fill();

      ctx.strokeStyle = light;
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(78, 10, 32, -Math.PI * 0.45, Math.PI * 0.45);
      ctx.stroke();

      // Steam lines
      ctx.strokeStyle = 'rgba(255,255,255,0.75)';
      ctx.lineWidth = 4;
      [-32, 0, 32].forEach((ox, i) => {
        ctx.beginPath();
        ctx.moveTo(ox, -65);
        ctx.quadraticCurveTo(ox - 18, -95, ox + 12, -125 - i * 8);
        ctx.stroke();
      });
    } else if (mission.iconType === 'room' || mission.iconType === 'arch') {
      // Isometric 3D Room Cube
      ctx.strokeStyle = light;
      ctx.lineWidth = 3;
      ctx.fillStyle = 'rgba(255,255,255,0.14)';
      ctx.beginPath();
      ctx.moveTo(0, -135);
      ctx.lineTo(135, -65);
      ctx.lineTo(135, 85);
      ctx.lineTo(0, 155);
      ctx.lineTo(-135, 85);
      ctx.lineTo(-135, -65);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, 15);
      ctx.lineTo(0, -135);
      ctx.moveTo(0, 15);
      ctx.lineTo(135, 85);
      ctx.moveTo(0, 15);
      ctx.lineTo(-135, 85);
      ctx.stroke();
    } else {
      // Orbiting Language Rings & Floating Vocabulary Sphere
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, 155, 58, (i * Math.PI) / 3 + index * 0.4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.48)';
        ctx.lineWidth = 2.2;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 62, 0, Math.PI * 2);
      ctx.fillStyle = light;
      ctx.fill();
    }
    ctx.restore();

    // 4. Card Frame & Featured Vocabulary Preview Chips on Left Side
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(42, 36, canvas.width - 84, canvas.height - 72);

    // Top Badges (Level & Star Rating)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.font = '700 18px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`MISSION #${mission.id} // ${mission.level}`, 74, 82);
    ctx.fillText(`★ ★ ★  ${mission.wordsCount.toUpperCase()}`, canvas.width - 330, 82);

    // Featured Vocabulary Pills inside the 3D Card
    mission.featuredWords.forEach((w, idx) => {
      const py = 145 + idx * 54;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
      ctx.beginPath();
      ctx.roundRect(74, py, 370, 42, 21);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`🔊  ${w}`, 94, py + 27);
    });

    // Bottom Large Editorial Title
    ctx.font = 'italic 600 56px "Playfair Display", Georgia, serif';
    ctx.fillStyle = '#ffffff';
    ctx.fillText(mission.title, 74, canvas.height - 105);

    ctx.font = '500 21px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.82)';
    ctx.fillText(mission.subtitle, 76, canvas.height - 64);

    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }

  function createMissionLabelTexture(mission) {
    const canvas = document.createElement('canvas');
    canvas.width = 820;
    canvas.height = 74;
    const ctx = canvas.getContext('2d');

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#1c1c1c';
    ctx.font = '700 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${mission.id}. ${mission.title}`, 4, 34);

    ctx.fillStyle = 'rgba(28, 28, 28, 0.62)';
    ctx.font = 'italic 400 19px "Playfair Display", Georgia, serif';
    ctx.fillText(mission.subtitle, 345, 34);

    ctx.strokeStyle = '#1c1c1c';
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(780, 26);
    ctx.lineTo(808, 26);
    ctx.moveTo(798, 17);
    ctx.lineTo(808, 26);
    ctx.lineTo(798, 35);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(28, 28, 28, 0.22)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(0, 62);
    ctx.lineTo(820, 62);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.needsUpdate = true;
    return tex;
  }

  /* ==========================================================================
     5. NATIVE ENGLISH WEB SPEECH TTS & LOFI GAME AUDIO ENGINE
     ========================================================================== */
  class GameAudioAndSpeechEngine {
    constructor() {
      this.ctx = null;
      this.muted = false;
      this.started = false;
      this.filterNode = null;
      this.masterGain = null;
      this.preferredVoice = null;
      this.initSpeechVoices();
    }

    initSpeechVoices() {
      if (!('speechSynthesis' in window)) return;
      const pickVoice = () => {
        const voices = window.speechSynthesis.getVoices();
        this.preferredVoice =
          voices.find((v) => v.lang === 'en-US' && /Natural|Google|Microsoft|Samantha|Guy|Aria/i.test(v.name)) ||
          voices.find((v) => v.lang.startsWith('en-US')) ||
          voices.find((v) => v.lang.startsWith('en'));
      };
      pickVoice();
      window.speechSynthesis.onvoiceschanged = pickVoice;
    }

    // Speaks English word or sentence aloud using real native browser TTS
    speakEnglish(text, rate = 0.94) {
      if (!('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'en-US';
        utter.rate = rate;
        utter.pitch = 1.0;
        if (this.preferredVoice) utter.voice = this.preferredVoice;
        window.speechSynthesis.speak(utter);
      } catch (err) {
        // Ignore TTS blocked error if no user gesture yet
      }
    }

    init(withAudio = true) {
      if (this.started) {
        if (this.ctx && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        this.setMute(!withAudio);
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;

      this.ctx = new AudioCtx();
      if (this.ctx.state === 'suspended') {
        this.ctx.resume();
      }
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = withAudio ? 0.36 : 0.0;

      this.filterNode = this.ctx.createBiquadFilter();
      this.filterNode.type = 'lowpass';
      this.filterNode.frequency.value = 3200;

      this.filterNode.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.muted = !withAudio;
      this.started = true;
      this.startLofiSequencer();
      this.updateUI();
    }

    startLofiSequencer() {
      // 4-Bar Chill Lofi Jazz Progression: Fmaj9 -> Em7 -> Dm9 -> Cmaj9
      const chords = [
        { bass: 87.31, notes: [174.61, 220.0, 261.63, 329.63, 392.0], melody: [523.25, 659.25, 587.33, 523.25] },
        { bass: 82.41, notes: [164.81, 196.0, 246.94, 293.66, 392.0], melody: [493.88, 587.33, 659.25, 783.99] },
        { bass: 73.42, notes: [146.83, 174.61, 220.0, 261.63, 329.63], melody: [440.0, 523.25, 587.33, 659.25] },
        { bass: 65.41, notes: [130.81, 164.81, 196.0, 246.94, 293.66], melody: [392.0, 523.25, 493.88, 440.0] }
      ];

      this._lofiStep = 0;
      const stepMs = 375; // ~80 BPM eighth-notes

      const playStep = () => {
        if (!this.ctx || this.muted) return;
        if (this.ctx.state === 'suspended') this.ctx.resume();

        const now = this.ctx.currentTime;
        const step = this._lofiStep % 32;
        const barIdx = Math.floor(step / 8);
        const beatInBar = step % 8;
        const chord = chords[barIdx];

        // 1. Warm Rhodes Electric Piano Chord on beat 0 & soft syncopation on beat 5
        if (beatInBar === 0 || beatInBar === 5) {
          const vel = beatInBar === 0 ? 0.11 : 0.065;
          const dur = beatInBar === 0 ? 2.1 : 1.1;
          chord.notes.forEach((freq, i) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = i % 2 === 0 ? 'triangle' : 'sine';
            osc.frequency.setValueAtTime(freq, now);
            osc.detune.setValueAtTime((i - 2) * 4, now);
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(vel / chord.notes.length, now + 0.045);
            g.gain.exponentialRampToValueAtTime(0.0008, now + dur);
            osc.connect(g);
            g.connect(this.filterNode);
            osc.start(now);
            osc.stop(now + dur + 0.05);
          });
        }

        // 2. Warm Sub-Bass on beats 0 and 4
        if (beatInBar === 0 || beatInBar === 4) {
          const bOsc = this.ctx.createOscillator();
          const bGain = this.ctx.createGain();
          bOsc.type = 'sine';
          bOsc.frequency.setValueAtTime(chord.bass, now);
          bGain.gain.setValueAtTime(0.001, now);
          bGain.gain.linearRampToValueAtTime(0.16, now + 0.03);
          bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.75);
          bOsc.connect(bGain);
          bGain.connect(this.filterNode);
          bOsc.start(now);
          bOsc.stop(now + 0.8);
        }

        // 3. Soft Lofi Kick on beats 0 and 5
        if (beatInBar === 0 || beatInBar === 5) {
          const kOsc = this.ctx.createOscillator();
          const kGain = this.ctx.createGain();
          kOsc.type = 'sine';
          kOsc.frequency.setValueAtTime(115, now);
          kOsc.frequency.exponentialRampToValueAtTime(38, now + 0.12);
          kGain.gain.setValueAtTime(0.22, now);
          kGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          kOsc.connect(kGain);
          kGain.connect(this.masterGain);
          kOsc.start(now);
          kOsc.stop(now + 0.18);
        }

        // 4. Gentle Lofi Rim/Snare on beats 2 and 6
        if (beatInBar === 2 || beatInBar === 6) {
          const sOsc = this.ctx.createOscillator();
          const sGain = this.ctx.createGain();
          sOsc.type = 'triangle';
          sOsc.frequency.setValueAtTime(320, now);
          sOsc.frequency.exponentialRampToValueAtTime(120, now + 0.075);
          sGain.gain.setValueAtTime(0.085, now);
          sGain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
          sOsc.connect(sGain);
          sGain.connect(this.filterNode);
          sOsc.start(now);
          sOsc.stop(now + 0.1);
        }

        // 5. Chill Pluck Melody notes on beats 1, 3, 6
        if (beatInBar === 1 || beatInBar === 3 || beatInBar === 6) {
          const mFreq = chord.melody[(beatInBar + barIdx) % chord.melody.length];
          const mOsc = this.ctx.createOscillator();
          const mGain = this.ctx.createGain();
          mOsc.type = 'sine';
          mOsc.frequency.setValueAtTime(mFreq, now);
          mGain.gain.setValueAtTime(0.001, now);
          mGain.gain.linearRampToValueAtTime(0.065, now + 0.02);
          mGain.gain.exponentialRampToValueAtTime(0.0008, now + 0.55);
          mOsc.connect(mGain);
          mGain.connect(this.filterNode);
          mOsc.start(now);
          mOsc.stop(now + 0.6);
        }

        this._lofiStep++;
      };

      playStep();
      this._lofiTimer = setInterval(playStep, stepMs);
    }

    setMute(mute) {
      this.muted = mute;
      if (this.ctx && this.masterGain) {
        if (!this.muted && this.ctx.state === 'suspended') {
          this.ctx.resume();
        }
        this.masterGain.gain.setTargetAtTime(this.muted ? 0.0 : 0.36, this.ctx.currentTime, 0.12);
      }
      this.updateUI();
    }

    toggleMute() {
      if (!this.started) {
        this.init(true);
        return;
      }
      this.setMute(!this.muted);
    }

    playRatchet() {
      if (!this.started || this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(980, now);
      osc.frequency.exponentialRampToValueAtTime(340, now + 0.04);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.05);
    }

    playHover() {
      if (!this.started || this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      gain.gain.setValueAtTime(0.07, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.24);
    }

    // Celebratory 2-note major chime when player finds a 3D object or answers a quiz correctly!
    playSuccessChime() {
      if (!this.started || this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.065);
        gain.gain.setValueAtTime(0.11, now + i * 0.065);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.065 + 0.35);
        osc.connect(gain);
        gain.connect(this.masterGain);
        osc.start(now + i * 0.065);
        osc.stop(now + i * 0.065 + 0.36);
      });
    }

    playErrorBuzz() {
      if (!this.started || this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(165, now);
      osc.frequency.linearRampToValueAtTime(130, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.21);
    }

    updateUI() {
      const label = document.getElementById('js-mute-label');
      if (label) label.textContent = this.muted ? 'NHẠC NỀN LOFI: TẮT' : 'NHẠC NỀN LOFI: BẬT';
      const hIcon = document.getElementById('js-header-music-icon');
      const hText = document.getElementById('js-header-music-text');
      if (hIcon) hIcon.textContent = this.muted ? '🔇' : '🎵';
      if (hText) hText.textContent = this.muted ? 'TẮT' : 'LOFI';
    }
  }

  /* ==========================================================================
     6. VERBATIM UNSEEN.CO GLSL SHADERS
     ========================================================================== */
  const COMMON_VERTEX_2D = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.0, 1.0);
    }
  `;

  const FLUID_VELOCITY_FRAG = `
    precision highp float;
    varying vec2 vUv;
    uniform sampler2D uTexture;
    uniform vec2 uCellSize;
    uniform vec2 uForce;
    uniform vec2 uMouse;
    uniform vec2 uPrevMouse;
    uniform vec2 uMouseVelocity;
    uniform float uMouseRadius;
    uniform float uPressure;

    float sdLine(vec2 p, vec2 a, vec2 b) {
      float velocity = clamp(length(uMouseVelocity), 0.5, 1.5);
      vec2 pa = p - a, ba = b - a;
      float denom = max(dot(ba, ba), 0.00001);
      float h = clamp(dot(pa, ba) / denom, 0.0, 1.0);
      return length(pa - ba * h) / velocity;
    }

    void main() {
      vec2 currentVel = texture2D(uTexture, vUv).xy * 2.0 - 1.0;
      vec2 advectedVel = texture2D(uTexture, vUv - currentVel * uCellSize * 2.5).xy * 2.0 - 1.0;

      float speed = length(uMouseVelocity);
      float dir = smoothstep(1.0 - uMouseRadius, 1.0, 1.0 - min(sdLine(vUv, uPrevMouse, uMouse), 1.0));
      dir *= step(0.0005, speed);

      vec2 nextVel = clamp((advectedVel + uForce * dir) * uPressure, vec2(-1.0), vec2(1.0));
      if (length(nextVel) < 0.006) nextVel = vec2(0.0);

      gl_FragColor = vec4(nextVel * 0.5 + 0.5, 0.0, 1.0);
    }
  `;

  const PROJECT_CARD_VERT = `
    precision highp float;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying float zPos;
    varying vec2 vFluidVel;

    uniform sampler2D u_fluidTex;
    uniform float u_time;
    uniform float u_heightOffset;
    uniform vec2 u_bendPoint;

    void main() {
      vUv = uv;
      vWorldPos = vec3(modelMatrix * vec4(position, 1.0));

      float noise = sin((vWorldPos.x - vWorldPos.y * 0.1) * 0.03 + -u_time * 1.1 + cos(vWorldPos.z * 0.04) * 10.0) * 50.0;
      float noise2 = sin((vWorldPos.x + vWorldPos.y * 0.1) * 0.01 + -u_time * 0.4) * 0.5;

      vec3 transformedPos = position;

      float ripple = sin((vWorldPos.x - vWorldPos.y) * 0.02 + -u_time * 2.0) * 12.0;
      transformedPos.z += ripple;

      transformedPos.z -= 1200.0 * smoothstep(u_bendPoint.x, u_bendPoint.y, vWorldPos.y);
      transformedPos.z -= noise * smoothstep(u_bendPoint.x, u_bendPoint.y, vWorldPos.y);
      transformedPos.y -= (1.5 - noise2) * smoothstep(u_bendPoint.x * 1.1, u_bendPoint.y * 0.7, vWorldPos.y) * u_heightOffset;

      vec4 earlyProjection = projectionMatrix * modelViewMatrix * vec4(transformedPos, 1.0);
      vec2 screenSpace = earlyProjection.xy / max(earlyProjection.w, 0.0001) * 0.5 + vec2(0.5);
      vec2 fluidVel = texture2D(u_fluidTex, screenSpace).xy * 2.0 - 1.0;
      vFluidVel = fluidVel;
      transformedPos.xy += fluidVel * 0.01 * vec2(1.0, u_heightOffset);

      zPos = ripple;

      gl_Position = projectionMatrix * modelViewMatrix * vec4(transformedPos, 1.0);
    }
  `;

  const PROJECT_CARD_FRAG = `
    precision highp float;
    varying vec2 vUv;
    varying vec3 vWorldPos;
    varying float zPos;
    varying vec2 vFluidVel;

    uniform sampler2D u_map;
    uniform float u_innerScale;
    uniform float u_opacity;
    uniform vec3 u_fogColor;
    uniform float u_fogNear;
    uniform float u_fogFar;
    uniform float u_isLabel;

    void main() {
      vec2 scaledUv = (vUv - 0.5) / u_innerScale + 0.5;
      vec4 imageColor = texture2D(u_map, clamp(scaledUv, 0.0, 1.0));

      imageColor.rgb += smoothstep(0.0, 10.0, zPos * 0.3) * 0.22 * (1.0 - u_isLabel);
      imageColor.rgb += length(vFluidVel) * 0.12 * (1.0 - u_isLabel);

      float depth = gl_FragCoord.z / gl_FragCoord.w;

      imageColor.a *= smoothstep(2000.0, 1500.0, depth);

      float fogFactor = smoothstep(u_fogNear, u_fogFar, depth);
      imageColor.rgb = mix(imageColor.rgb, u_fogColor, fogFactor);
      imageColor.a *= u_opacity;

      gl_FragColor = imageColor;
    }
  `;

  const PEEL_CARD_VERT = `
    precision highp float;
    varying vec2 vUv;
    varying vec2 vScreenCoords;
    varying float vPeelShadow;

    uniform float u_peelProgress;
    uniform float u_time;

    void main() {
      vUv = uv;
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vec3 pos = worldPosition.xyz;

      float peelWave = clamp(1.15 - u_peelProgress - uv.y * 0.55, 0.0, 1.0);
      float curveZ = pow(peelWave, 1.6) * 240.0;
      pos.z += curveZ;
      pos.y -= pow(peelWave, 2.0) * 38.0;
      pos.x *= 1.0 + peelWave * 0.05;

      vPeelShadow = peelWave;

      vec4 clipPos = projectionMatrix * viewMatrix * vec4(pos, 1.0);
      vScreenCoords = clipPos.xy / max(clipPos.w, 0.0001);
      gl_Position = clipPos;
    }
  `;

  const PEEL_CARD_FRAG = `
    precision highp float;
    varying vec2 vUv;
    varying vec2 vScreenCoords;
    varying float vPeelShadow;

    uniform sampler2D u_map;
    uniform float u_innerY;

    void main() {
      vec2 pUv = vUv;
      pUv.y = clamp(pUv.y + u_innerY * 0.08, 0.0, 1.0);

      float edgeFactor = smoothstep(0.62, 0.98, abs(vScreenCoords.y));
      float shift = edgeFactor * 0.01 + vPeelShadow * 0.004;

      float r = texture2D(u_map, pUv + vec2(shift, 0.0)).r;
      float g = texture2D(u_map, pUv).g;
      float b = texture2D(u_map, pUv - vec2(shift, 0.0)).b;

      vec3 col = vec3(r, g, b);
      col *= (1.0 - vPeelShadow * 0.22);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  const POST_SCREEN_FX_FRAG = `
    precision highp float;
    varying vec2 vUv;

    uniform sampler2D tDiffuse;
    uniform sampler2D uFluidTexture;
    uniform float u_time;
    uniform float u_maxDistort;
    uniform float u_bendAmount;
    uniform float u_vignetteStrength;
    uniform float u_imageDistortion;

    const int iterations = 5;

    vec2 barrelDistortion(vec2 coord, float amt) {
      vec2 cc = coord - 0.5;
      float dist = dot(cc, cc);
      return coord + cc * dist * amt;
    }

    float sat(float t) { return clamp(t, 0.0, 1.0); }
    float linterp(float t) { return sat(1.0 - abs(2.0 * t - 1.0)); }
    float remap(float t, float a, float b) { return sat((t - a) / (b - a)); }

    vec4 spectrum_offset(float t) {
      float lo = step(t, 0.5);
      float hi = 1.0 - lo;
      float w = linterp(remap(t, 1.0 / 6.0, 5.0 / 6.0));
      vec4 ret = vec4(lo, 1.0, hi, 1.0) * vec4(1.0 - w, w, 1.0 - w, 1.0);
      return pow(ret, vec4(1.0 / 2.2));
    }

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }

    void main() {
      vec2 fluidVel = texture2D(uFluidTexture, vUv).xy * 2.0 - 1.0;
      vec2 fluidOffset = fluidVel * u_imageDistortion;
      vec2 baseUv = vUv - fluidOffset;

      vec4 sumcol = vec4(0.0);
      vec4 sumw = vec4(0.0);
      float reci_num_iter_f = 1.0 / float(iterations);

      for (int i = 0; i < iterations; i++) {
        float t = float(i) * reci_num_iter_f;
        vec4 w = spectrum_offset(t);
        sumw += w;
        vec2 distortedUv = barrelDistortion(baseUv, u_bendAmount * u_maxDistort * t);
        sumcol += w * texture2D(tDiffuse, clamp(distortedUv, 0.001, 0.999));
      }

      vec4 sceneColor = sumcol / sumw;

      vec2 uv2 = vUv * (1.0 - vUv.yx);
      float vig = pow(max(uv2.x * uv2.y * 20.0, 0.0), u_vignetteStrength);
      vec3 finalRgb = mix(vec3(0.12, 0.11, 0.10), sceneColor.rgb, vig);

      float grain = (hash12(gl_FragCoord.xy + mod(u_time * 60.0, 100.0)) - 0.5) * 0.02;
      finalRgb += grain;

      gl_FragColor = vec4(finalRgb, 1.0);
    }
  `;

  /* ==========================================================================
     7. MAIN CONTROLLER (`Linguaverse3DEngine`)
     ========================================================================== */
  class Linguaverse3DEngine {
    constructor() {
      this.canvas = document.getElementById('gl');
      this.hitTarget = document.getElementById('asscroll-hit-target');
      this.audio = new GameAudioAndSpeechEngine();

      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.isTouchOrMobile = window.matchMedia('(hover: none), (pointer: coarse), (max-width: 900px)').matches;
      if (this.isTouchOrMobile) {
        const cEl = document.getElementById('js-cursor');
        if (cEl) cEl.style.display = 'none';
      }

      this.currentView = 'projects';
      this.lensFxEnabled = true;

      // Player Gamification State
      this.xp = 0;
      this.streak = 0;
      this.level = 1;
      this.activeVocabIndex = 0;
      this.isHuntMode = true;
      this.currentQuestTargetIndex = 0;
      this.foundObjectsSet = new Set();

      // Quiz & Scramble State
      this.quizIndex = 0;
      this.quizAnswered = false;
      this.scrambleIndex = 0;
      this.placedWords = [];

      // Scroll Physics State
      this.scrollPos = 0;
      this.smoothScrollPos = 0;
      this.projectsHeight = 1800;
      this.velocity = 0;
      this.smoothScrollDelta = 0;

      this.caseScrollPos = 0;
      this.caseSmoothScrollPos = 0;
      this.caseMaxScroll = 1600;

      this.isPointerDown = false;
      this.isDragging = false;
      this.dragStartX = 0;
      this.dragStartY = 0;
      this.dragPrevY = 0;

      this.mouseNDC = new THREE.Vector2(0, 0);
      this.mouseUV = new THREE.Vector2(0.5, 0.5);
      this.prevMouseUV = new THREE.Vector2(0.5, 0.5);
      this.mouseVel = new THREE.Vector2(0, 0);
      this.smoothMouse = new THREE.Vector2(0, 0);
      this.smoothMouse2 = new THREE.Vector2(0, 0);

      this.cursorPx = { x: this.width / 2, y: this.height / 2 };
      this.cursorCirclePx = { x: this.width / 2, y: this.height / 2 };

      this.clock = new THREE.Clock();
      this.raycaster = new THREE.Raycaster();
      this.hoveredCard = null;
      this.roomClickableMeshes = [];
      this.roomObjectGroups = [];

      this.initSplitTextNav();
      this.initWebGL();
      this.initFluidSimulation();
      this.initProjectsWaterfallScene();
      this.init3DWordHunterRoomScene();
      this.initCaseStudyPeelScene();
      this.initPostProcessing();
      this.initQuizAndScrambleGames();
      this.bindEvents();

      gsap.ticker.add((time) => this.onRaf(time));
    }

    /* ------------------------------------------------------------------------
       GAMIFICATION XP, LEVEL & STREAK SYSTEM
       ------------------------------------------------------------------------ */
    awardXP(amount, label = 'AWESOME!') {
      this.xp += amount;
      this.streak += 1;
      this.level = Math.floor(this.xp / 150) + 1;

      const xpEl = document.getElementById('js-xp-count');
      const streakEl = document.getElementById('js-streak-count');
      const lvlEl = document.getElementById('js-player-lvl');
      const fillEl = document.getElementById('js-xp-fill');

      if (xpEl) xpEl.textContent = this.xp;
      if (streakEl) streakEl.textContent = this.streak;
      if (lvlEl) lvlEl.textContent = `LV.${this.level}`;
      if (fillEl) {
        const pct = Math.min(100, Math.max(12, ((this.xp % 150) / 150) * 100));
        fillEl.style.width = `${pct}%`;
      }

      this.audio.playSuccessChime();

      const toast = document.getElementById('js-xp-toast');
      if (toast) {
        toast.textContent = `+${amount} XP • ${label} (STREAK x${this.streak} 🔥)`;
        toast.classList.add('is-shown');
        clearTimeout(this._toastTimer);
        this._toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2100);
      }
    }

    resetStreak() {
      this.streak = 0;
      const streakEl = document.getElementById('js-streak-count');
      if (streakEl) streakEl.textContent = '0';
      this.audio.playErrorBuzz();
    }

    initSplitTextNav() {
      const splitElements = document.querySelectorAll('[data-split]');
      splitElements.forEach((el) => {
        const text = el.textContent;
        el.innerHTML = '';
        for (let i = 0; i < text.length; i++) {
          const span = document.createElement('span');
          span.className = 'char';
          span.innerHTML = text[i] === ' ' ? '&nbsp;' : text[i];
          el.appendChild(span);
        }
      });

      const navItems = document.querySelectorAll('.nav-item');
      navItems.forEach((item) => {
        const primaryChars = item.querySelectorAll('.nav-item__primary .char');
        const italicChars = item.querySelectorAll('.nav-item__italic .char');
        gsap.set(italicChars, { yPercent: 140 });

        item.addEventListener('mouseenter', () => {
          this.audio.playRatchet();
          gsap.to(primaryChars, { yPercent: -130, duration: 0.45, ease: 'circ.inOut', stagger: 0.014, overwrite: true });
          gsap.to(italicChars, { yPercent: 0, duration: 0.45, ease: 'circ.inOut', stagger: 0.014, overwrite: true });
        });

        item.addEventListener('mouseleave', () => {
          gsap.to(primaryChars, { yPercent: 0, duration: 0.45, ease: 'circ.inOut', stagger: 0.012, overwrite: true });
          gsap.to(italicChars, { yPercent: 140, duration: 0.45, ease: 'circ.inOut', stagger: 0.012, overwrite: true });
        });
      });
    }

    initWebGL() {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: true,
        powerPreference: 'high-performance'
      });
      this.renderer.setSize(this.width, this.height);
      this.renderer.setPixelRatio(this.dpr);
      this.renderer.setClearColor(0xe5e3de, 1);

      this.scene = new THREE.Scene();
      this.scene.fog = new THREE.Fog(0xe5e3de, 500, 4500);

      this.camZ = 2000;
      const fov = 2 * Math.atan(this.height / 2 / this.camZ) * (180 / Math.PI);
      this.camera = new THREE.PerspectiveCamera(fov, this.width / this.height, 25, 4500);
      this.camera.position.set(0, 0, this.camZ);

      this.orbitControls = new THREE.OrbitControls(this.camera, this.hitTarget);
      this.orbitControls.enabled = false;
      this.orbitControls.enableDamping = true;
      this.orbitControls.dampingFactor = 0.065;
      this.orbitControls.rotateSpeed = 0.78;
      this.orbitControls.zoomSpeed = 1.1;
      this.orbitControls.panSpeed = 0.85;
      this.orbitControls.minDistance = 420;
      this.orbitControls.maxDistance = 2600;
      this.orbitControls.maxPolarAngle = Math.PI * 0.49; // Keep above studio floor

      this.sceneRT = new THREE.WebGLRenderTarget(this.width * this.dpr, this.height * this.dpr, {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat
      });
    }

    initFluidSimulation() {
      const res = 128;
      const rtOpts = {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        format: THREE.RGBAFormat,
        type: THREE.UnsignedByteType
      };
      this.fluidRT_A = new THREE.WebGLRenderTarget(res, res, rtOpts);
      this.fluidRT_B = new THREE.WebGLRenderTarget(res, res, rtOpts);

      this.fluidScene = new THREE.Scene();
      this.fluidCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      this.fluidMaterial = new THREE.ShaderMaterial({
        vertexShader: COMMON_VERTEX_2D,
        fragmentShader: FLUID_VELOCITY_FRAG,
        uniforms: {
          uTexture: { value: null },
          uCellSize: { value: new THREE.Vector2(1 / res, 1 / res) },
          uForce: { value: new THREE.Vector2(0, 0) },
          uMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uPrevMouse: { value: new THREE.Vector2(0.5, 0.5) },
          uMouseVelocity: { value: new THREE.Vector2(0, 0) },
          uMouseRadius: { value: 0.14 },
          uPressure: { value: 0.965 }
        }
      });

      const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.fluidMaterial);
      this.fluidScene.add(quad);

      this.renderer.setClearColor(new THREE.Color(128 / 255, 128 / 255, 0), 1);
      this.renderer.setRenderTarget(this.fluidRT_A);
      this.renderer.clear();
      this.renderer.setRenderTarget(this.fluidRT_B);
      this.renderer.clear();
      this.renderer.setRenderTarget(null);
      this.renderer.setClearColor(0xe5e3de, 1);
    }

    stepFluidSimulation() {
      this.fluidMaterial.uniforms.uTexture.value = this.fluidRT_A.texture;
      this.fluidMaterial.uniforms.uMouse.value.copy(this.mouseUV);
      this.fluidMaterial.uniforms.uPrevMouse.value.copy(this.prevMouseUV);
      this.fluidMaterial.uniforms.uMouseVelocity.value.copy(this.mouseVel);
      this.fluidMaterial.uniforms.uForce.value.copy(this.mouseVel).multiplyScalar(3.2);

      this.renderer.setRenderTarget(this.fluidRT_B);
      this.renderer.render(this.fluidScene, this.fluidCamera);
      this.renderer.setRenderTarget(null);

      const tmp = this.fluidRT_A;
      this.fluidRT_A = this.fluidRT_B;
      this.fluidRT_B = tmp;

      this.prevMouseUV.copy(this.mouseUV);
      this.mouseVel.multiplyScalar(0.85);
    }

    /* ------------------------------------------------------------------------
       D. TAB 01: SẢNH CHỦ ĐỀ 3D (WATERFALL MISSION DECKS)
       ------------------------------------------------------------------------ */
    initProjectsWaterfallScene() {
      this.projectsRoot = new THREE.Group();
      this.scene.add(this.projectsRoot);

      this.corridorGroup = new THREE.Group();
      this.projectsRoot.add(this.corridorGroup);

      const archLight = new THREE.DirectionalLight(0xfff8eb, 0.98);
      archLight.position.set(220, 540, 1400);
      const ambLight = new THREE.AmbientLight(0xe5e3de, 0.8);
      this.projectsRoot.add(archLight, ambLight);

      const archMat = new THREE.MeshLambertMaterial({ color: 0xefede8 });

      for (let i = 0; i < 6; i++) {
        const zPos = 980 - i * 340;
        [-1, 1].forEach((side) => {
          const xPos = side * 490;
          const pillar = new THREE.Mesh(new THREE.BoxGeometry(56, 520, 95), archMat);
          pillar.position.set(xPos, -140, zPos);
          this.corridorGroup.add(pillar);

          const archTop = new THREE.Mesh(new THREE.CylinderGeometry(110, 110, 56, 24, 1, false, 0, Math.PI), archMat);
          archTop.rotation.z = Math.PI / 2;
          archTop.rotation.y = side * (Math.PI / 2);
          archTop.position.set(xPos, 120, zPos - 110);
          this.corridorGroup.add(archTop);
        });
      }

      // 120 Flying Paper Planes / Butterflies
      this.butterflyCount = 120;
      const bGeo = new THREE.PlaneGeometry(14, 11, 2, 1);
      const bMat = new THREE.MeshBasicMaterial({
        color: 0x4a3d33,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45
      });
      this.butterfliesMesh = new THREE.InstancedMesh(bGeo, bMat, this.butterflyCount);
      this.butterflyData = [];
      const dummy = new THREE.Object3D();

      for (let i = 0; i < this.butterflyCount; i++) {
        const data = {
          x: (Math.random() - 0.5) * 950,
          y: (Math.random() - 0.5) * 750,
          z: 950 - Math.random() * 1800,
          speed: 0.5 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2
        };
        this.butterflyData.push(data);
        dummy.position.set(data.x, data.y, data.z);
        dummy.updateMatrix();
        this.butterfliesMesh.setMatrixAt(i, dummy.matrix);
      }
      this.projectsRoot.add(this.butterfliesMesh);

      this.cardsContainer = new THREE.Group();
      this.projectsRoot.add(this.cardsContainer);

      const sharedPlaneGeo = new THREE.PlaneGeometry(1, 1, 12, 12);
      this.projectCards = [];

      ENGLISH_MISSIONS.forEach((mission, idx) => {
        const cardGroup = new THREE.Group();
        cardGroup.userData = { project: mission, index: idx, active: true };

        const artTex = createMissionCardTexture(mission, idx);
        const labelTex = createMissionLabelTexture(mission);

        const thumbMat = new THREE.ShaderMaterial({
          vertexShader: PROJECT_CARD_VERT,
          fragmentShader: PROJECT_CARD_FRAG,
          transparent: true,
          side: THREE.DoubleSide,
          uniforms: {
            u_time: { value: 0 },
            u_bendPoint: { value: new THREE.Vector2(100, 700) },
            u_heightOffset: { value: 1.0 },
            u_fluidTex: { value: this.fluidRT_A.texture },
            u_map: { value: artTex },
            u_innerScale: { value: 1.0 },
            u_opacity: { value: 1.0 },
            u_fogColor: { value: new THREE.Color(0xe5e3de) },
            u_fogNear: { value: 500.0 },
            u_fogFar: { value: 4500.0 },
            u_isLabel: { value: 0.0 }
          }
        });

        const labelMat = new THREE.ShaderMaterial({
          vertexShader: PROJECT_CARD_VERT,
          fragmentShader: PROJECT_CARD_FRAG,
          transparent: true,
          side: THREE.DoubleSide,
          uniforms: {
            u_time: { value: 0 },
            u_bendPoint: { value: new THREE.Vector2(100, 700) },
            u_heightOffset: { value: 430.0 / 74.0 },
            u_fluidTex: { value: this.fluidRT_A.texture },
            u_map: { value: labelTex },
            u_innerScale: { value: 1.0 },
            u_opacity: { value: 1.0 },
            u_fogColor: { value: new THREE.Color(0xe5e3de) },
            u_fogNear: { value: 500.0 },
            u_fogFar: { value: 4500.0 },
            u_isLabel: { value: 1.0 }
          }
        });

        const thumbMesh = new THREE.Mesh(sharedPlaneGeo, thumbMat);
        thumbMesh.userData = { parentCard: cardGroup };
        const labelMesh = new THREE.Mesh(sharedPlaneGeo, labelMat);

        cardGroup.add(thumbMesh);
        cardGroup.add(labelMesh);
        this.cardsContainer.add(cardGroup);

        this.projectCards.push({
          group: cardGroup,
          thumbMesh,
          labelMesh,
          thumbMat,
          labelMat,
          project: mission,
          artTex
        });
      });

      this.layoutProjectCards('all', false);
    }

    layoutProjectCards(filterCategory = 'all', animate = true) {
      const isMd = this.width >= 1024;
      const isLg = this.width >= 1366;
      const isSm = this.width >= 768;

      let l = 0.21;
      if (isLg) l = 0.35;
      else if (isMd) l = 0.28;
      else if (isSm) l = 0.30;

      let c = 1.0;
      if (this.width >= 1921) c = 1.2;
      else if (isLg) c = 1.25;

      const rX = 820 * l * c;
      const rY = 430 * l * c;
      const labelW = 820 * l * c;
      const labelH = 74 * l * c;

      const bendVec = new THREE.Vector2(100, 700);
      if (isMd || isLg) {
        bendVec.set(100, 700).multiplyScalar(this.height / 1100);
      } else if (isSm) {
        bendVec.set(80, 500);
      } else {
        bendVec.set(80, 600);
      }

      const h = rY + 24;
      const cols = isMd ? 2 : 1;
      const gap = (isMd ? 20 : 10) * c;
      const topOffset = this.height * 0.04;

      let u = 0;
      this.projectsHeight = 0;

      this.projectCards.forEach((card) => {
        const matches = filterCategory === 'all' || card.project.category === filterCategory;
        card.group.userData.active = matches;

        card.thumbMesh.scale.set(rX, rY, 1);
        card.labelMesh.scale.set(labelW, labelH, 1);
        card.labelMesh.position.set(0, -0.5 * rY - 0.5 * labelH - 6, 0);

        card.thumbMat.uniforms.u_bendPoint.value.copy(bendVec);
        card.labelMat.uniforms.u_bendPoint.value.copy(bendVec);
        card.labelMat.uniforms.u_heightOffset.value = 430.0 / 74.0;

        if (matches) {
          let f = (u % cols) * rX + (u % cols) * gap;
          if (cols > 1) f -= 0.5 * (rX + gap);

          const row = Math.floor(u / cols);
          const p = row * (h + gap) + topOffset;

          if (u % cols === 0) this.projectsHeight += h + gap;

          card.group.visible = true;

          if (animate) {
            gsap.to(card.group.position, { x: f, y: -p, z: 1000, duration: 0.85, ease: 'expo.out' });
            gsap.to([card.thumbMat.uniforms.u_opacity, card.labelMat.uniforms.u_opacity], { value: 1.0, duration: 0.65, ease: 'power2.out' });
          } else {
            card.group.position.set(f, -p, 1000);
          }

          u++;
        } else if (animate) {
          gsap.to(card.group.position, { z: 900, duration: 0.5, ease: 'power2.in' });
          gsap.to([card.thumbMat.uniforms.u_opacity, card.labelMat.uniforms.u_opacity], {
            value: 0.0,
            duration: 0.45,
            onComplete: () => {
              if (!card.group.userData.active) card.group.visible = false;
            }
          });
        } else {
          card.group.visible = false;
        }
      });

      this.projectsHeight = Math.max(250, this.projectsHeight - h * 0.4);
      this.scrollPos = 0;
    }

    /* ------------------------------------------------------------------------
       E. TAB 02: PHÒNG SĂN TỪ 3D (COZY 3D STUDIO ROOM WITH 8 CLICKABLE OBJECTS)
       ------------------------------------------------------------------------ */
    init3DWordHunterRoomScene() {
      this.roomRoot = new THREE.Group();
      this.roomRoot.visible = false;
      this.scene.add(this.roomRoot);

      // Warm Cozy Studio Lighting
      const sunLight = new THREE.DirectionalLight(0xfff4e0, 1.25);
      sunLight.position.set(350, 620, 480);
      const fillLight = new THREE.DirectionalLight(0xd9e4f5, 0.65);
      fillLight.position.set(-420, 280, 320);
      const lampSpot = new THREE.PointLight(0xffcf70, 0.9, 550);
      lampSpot.position.set(100, 95, -10);
      const amb = new THREE.AmbientLight(0xe5e3de, 0.78);
      this.roomRoot.add(sunLight, fillLight, lampSpot, amb);

      // 1. Isometric Studio Room Architecture (Wooden Floor, Back Wall, Rug, Wooden Desk)
      const floorMat = new THREE.MeshLambertMaterial({ color: 0xc8a986 });
      const wallMat = new THREE.MeshLambertMaterial({ color: 0xf2ede4 });
      const rugMat = new THREE.MeshLambertMaterial({ color: 0xdfd5c6 });
      const woodDeskMat = new THREE.MeshStandardMaterial({ color: 0x8c5c38, roughness: 0.55 });
      const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x262626, roughness: 0.4, metalness: 0.6 });

      const floor = new THREE.Mesh(new THREE.BoxGeometry(620, 16, 460), floorMat);
      floor.position.set(0, -108, 0);
      const backWall = new THREE.Mesh(new THREE.BoxGeometry(620, 390, 18), wallMat);
      backWall.position.set(0, 80, -220);
      const rug = new THREE.Mesh(new THREE.CylinderGeometry(210, 210, 4, 48), rugMat);
      rug.position.set(10, -99, 30);

      // Main Study Desk in center
      const deskTop = new THREE.Mesh(new THREE.BoxGeometry(270, 12, 130), woodDeskMat);
      deskTop.position.set(15, -6, 15);
      this.roomRoot.add(floor, backWall, rug, deskTop);
      [-115, 145].forEach((lx) => {
        [-38, 68].forEach((lz) => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(5, 4, 96, 12), darkMetalMat);
          leg.position.set(lx, -54, lz);
          this.roomRoot.add(leg);
        });
      });

      // Helper to register clickable 3D vocabulary object groups
      const registerVocabObject = (vocabIndex, group) => {
        group.userData = { vocabIndex };
        group.traverse((child) => {
          if (child.isMesh) {
            child.userData = { vocabIndex, parentGroup: group };
            this.roomClickableMeshes.push(child);
          }
        });
        this.roomRoot.add(group);
        this.roomObjectGroups[vocabIndex] = group;
      };

      // OBJECT ①: ESPRESSO (Red-orange ceramic cup, white saucer, dark espresso & rising steam)
      const espressoGroup = new THREE.Group();
      espressoGroup.position.set(-75, 0, 48);
      const saucer = new THREE.Mesh(
        new THREE.CylinderGeometry(24, 18, 4, 24),
        new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 })
      );
      const cup = new THREE.Mesh(
        new THREE.CylinderGeometry(16, 12, 22, 24),
        new THREE.MeshStandardMaterial({ color: 0xd95938, roughness: 0.3 })
      );
      cup.position.y = 12;
      const coffeeLiquid = new THREE.Mesh(
        new THREE.CircleGeometry(14.5, 24),
        new THREE.MeshBasicMaterial({ color: 0x2b180e })
      );
      coffeeLiquid.rotation.x = -Math.PI / 2;
      coffeeLiquid.position.y = 23.2;
      const cupHandle = new THREE.Mesh(
        new THREE.TorusGeometry(7, 2.2, 12, 24),
        new THREE.MeshStandardMaterial({ color: 0xd95938, roughness: 0.3 })
      );
      cupHandle.position.set(-16, 12, 0);
      espressoGroup.add(saucer, cup, coffeeLiquid, cupHandle);
      registerVocabObject(0, espressoGroup);

      // OBJECT ②: LAPTOP (Silver aluminum body + glowing code screen)
      const laptopGroup = new THREE.Group();
      laptopGroup.position.set(18, 1, 18);
      const laptopBase = new THREE.Mesh(
        new THREE.BoxGeometry(84, 5, 58),
        new THREE.MeshStandardMaterial({ color: 0xd0d5dd, metalness: 0.65, roughness: 0.3 })
      );
      const keyboard = new THREE.Mesh(
        new THREE.PlaneGeometry(72, 36),
        new THREE.MeshBasicMaterial({ color: 0x22252a })
      );
      keyboard.rotation.x = -Math.PI / 2;
      keyboard.position.y = 2.8;
      const screenLid = new THREE.Mesh(
        new THREE.BoxGeometry(84, 54, 4),
        new THREE.MeshStandardMaterial({ color: 0xc2c7d0, metalness: 0.6, roughness: 0.35 })
      );
      screenLid.position.set(0, 27, -28);
      screenLid.rotation.x = -0.22;
      const glowingScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(76, 46),
        new THREE.MeshBasicMaterial({ color: 0x243b55 })
      );
      glowingScreen.position.set(0, 27, -25.8);
      glowingScreen.rotation.x = -0.22;
      laptopGroup.add(laptopBase, keyboard, screenLid, glowingScreen);
      registerVocabObject(1, laptopGroup);

      // OBJECT ③: DESK LAMP (Golden brass base, angled arm & glowing shade)
      const lampGroup = new THREE.Group();
      lampGroup.position.set(112, 0, -15);
      const brassMat = new THREE.MeshStandardMaterial({ color: 0xd9a145, metalness: 0.72, roughness: 0.28 });
      const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(20, 22, 6, 24), brassMat);
      const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(3.5, 3.5, 76, 16), brassMat);
      lampStem.position.set(6, 38, 0);
      lampStem.rotation.z = -0.18;
      const lampShade = new THREE.Mesh(new THREE.ConeGeometry(24, 30, 24, 1, true), brassMat);
      lampShade.position.set(-10, 72, 0);
      lampShade.rotation.z = 0.45;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(9, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0xfff3b0 })
      );
      bulb.position.set(-12, 65, 0);
      lampGroup.add(lampBase, lampStem, lampShade, bulb);
      registerVocabObject(2, lampGroup);

      // OBJECT ④: BOOKSHELF (Tall wooden shelving unit with colorful rows of books)
      const shelfGroup = new THREE.Group();
      shelfGroup.position.set(-215, 25, -155);
      const shelfFrameMat = new THREE.MeshStandardMaterial({ color: 0x70492b, roughness: 0.65 });
      const leftSide = new THREE.Mesh(new THREE.BoxGeometry(12, 250, 65), shelfFrameMat);
      leftSide.position.x = -58;
      const rightSide = new THREE.Mesh(new THREE.BoxGeometry(12, 250, 65), shelfFrameMat);
      rightSide.position.x = 58;
      shelfGroup.add(leftSide, rightSide);

      const bookColors = [0xd95938, 0x3b7a57, 0x3b5998, 0xe0a943, 0x8c4b6e, 0xe8d8c8];
      [-115, -45, 25, 95, 122].forEach((sy, sIdx) => {
        const plank = new THREE.Mesh(new THREE.BoxGeometry(128, 10, 65), shelfFrameMat);
        plank.position.y = sy;
        shelfGroup.add(plank);

        if (sIdx < 4) {
          for (let b = 0; b < 6; b++) {
            const bw = 12 + (b % 2) * 3;
            const bh = 42 + ((b + sIdx) % 3) * 6;
            const book = new THREE.Mesh(
              new THREE.BoxGeometry(bw, bh, 46),
              new THREE.MeshLambertMaterial({ color: bookColors[(b + sIdx) % bookColors.length] })
            );
            book.position.set(-42 + b * 16, sy + 5 + bh / 2, 2);
            shelfGroup.add(book);
          }
        }
      });
      registerVocabObject(3, shelfGroup);

      // OBJECT ⑤: ARMCHAIR (Cozy teal velvet sofa chair + pastel pink throw pillow)
      const chairGroup = new THREE.Group();
      chairGroup.position.set(215, -52, 75);
      chairGroup.rotation.y = -0.48;
      const tealFabricMat = new THREE.MeshStandardMaterial({ color: 0x2c5e58, roughness: 0.75 });
      const seat = new THREE.Mesh(new THREE.BoxGeometry(125, 32, 115), tealFabricMat);
      const backrest = new THREE.Mesh(new THREE.BoxGeometry(125, 95, 28), tealFabricMat);
      backrest.position.set(0, 52, -44);
      backrest.rotation.x = -0.12;
      const leftArm = new THREE.Mesh(new THREE.BoxGeometry(24, 58, 115), tealFabricMat);
      leftArm.position.set(-55, 22, 0);
      const rightArm = new THREE.Mesh(new THREE.BoxGeometry(24, 58, 115), tealFabricMat);
      rightArm.position.set(55, 22, 0);
      const cushion = new THREE.Mesh(
        new THREE.BoxGeometry(52, 46, 18),
        new THREE.MeshLambertMaterial({ color: 0xebb9b0 })
      );
      cushion.position.set(10, 35, -22);
      cushion.rotation.z = 0.22;
      chairGroup.add(seat, backrest, leftArm, rightArm, cushion);
      registerVocabObject(4, chairGroup);

      // OBJECT ⑥: HOUSEPLANT (Terracotta pot + lush green Monstera leaves)
      const plantGroup = new THREE.Group();
      plantGroup.position.set(205, -52, -135);
      const pot = new THREE.Mesh(
        new THREE.CylinderGeometry(38, 26, 76, 24),
        new THREE.MeshStandardMaterial({ color: 0xc46845, roughness: 0.65 })
      );
      const leafMat = new THREE.MeshLambertMaterial({ color: 0x2e6f40, side: THREE.DoubleSide });
      for (let i = 0; i < 9; i++) {
        const angle = (i / 9) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(28, 16, 12), leafMat);
        leaf.scale.set(1.3, 0.22, 2.1);
        leaf.position.set(Math.cos(angle) * 34, 55 + (i % 3) * 18, Math.sin(angle) * 34);
        leaf.rotation.y = -angle;
        leaf.rotation.x = 0.45;
        plantGroup.add(leaf);
      }
      plantGroup.add(pot);
      registerVocabObject(5, plantGroup);

      // OBJECT ⑦: WALL CLOCK (Round minimalist clock on back wall with hour & minute hands)
      const clockGroup = new THREE.Group();
      clockGroup.position.set(15, 225, -206);
      const clockRim = new THREE.Mesh(
        new THREE.CylinderGeometry(58, 58, 10, 36),
        woodDeskMat
      );
      clockRim.rotation.x = Math.PI / 2;
      const clockFace = new THREE.Mesh(
        new THREE.CircleGeometry(50, 36),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      clockFace.position.z = 5.5;
      const hourHand = new THREE.Mesh(new THREE.BoxGeometry(5, 28, 2), darkMetalMat);
      hourHand.position.set(8, 6, 7);
      hourHand.rotation.z = -0.65;
      const minHand = new THREE.Mesh(new THREE.BoxGeometry(3.5, 38, 2), darkMetalMat);
      minHand.position.set(0, 14, 7.5);
      clockGroup.add(clockRim, clockFace, hourHand, minHand);
      registerVocabObject(6, clockGroup);

      // OBJECT ⑧: ACOUSTIC GUITAR (Warm spruce wood body, soundhole & fretboard leaning on left)
      const guitarGroup = new THREE.Group();
      guitarGroup.position.set(-195, -42, 85);
      guitarGroup.rotation.z = -0.22;
      guitarGroup.rotation.y = 0.45;
      const guitarWoodMat = new THREE.MeshStandardMaterial({ color: 0xb87333, roughness: 0.4 });
      const lowerBout = new THREE.Mesh(new THREE.CylinderGeometry(42, 42, 18, 28), guitarWoodMat);
      lowerBout.rotation.x = Math.PI / 2;
      const upperBout = new THREE.Mesh(new THREE.CylinderGeometry(31, 31, 18, 28), guitarWoodMat);
      upperBout.rotation.x = Math.PI / 2;
      upperBout.position.y = 44;
      const soundHole = new THREE.Mesh(
        new THREE.CircleGeometry(13, 24),
        new THREE.MeshBasicMaterial({ color: 0x1a130e })
      );
      soundHole.position.set(0, 32, 9.5);
      const neck = new THREE.Mesh(new THREE.BoxGeometry(11, 115, 8), darkMetalMat);
      neck.position.set(0, 105, 2);
      guitarGroup.add(lowerBout, upperBout, soundHole, neck);
      registerVocabObject(7, guitarGroup);

      // Build DOM Pins for the 8 3D Vocabulary Objects
      this.hotspotPins = [];
      const hotspotsLayer = document.getElementById('js-hotspots-layer');
      if (hotspotsLayer) {
        hotspotsLayer.innerHTML = '';
        ROOM_3D_VOCAB_OBJECTS.forEach((obj, idx) => {
          const pin = document.createElement('button');
          pin.className = `hotspot-pin${idx === 0 ? ' is-active' : ''}`;
          pin.innerHTML = `<span>${idx + 1}</span><span class="hotspot-pin__tooltip">${obj.word}</span>`;
          pin.addEventListener('click', (e) => {
            e.stopPropagation();
            this.handle3DObjectSelected(idx, true);
          });
          hotspotsLayer.appendChild(pin);
          this.hotspotPins.push({ el: pin, data: obj });
        });
      }

      this.pickNew3DQuestTarget(0);
    }

    pickNew3DQuestTarget(forcedIndex = null) {
      if (forcedIndex !== null) {
        this.currentQuestTargetIndex = forcedIndex;
      } else {
        const nextIdx = (this.currentQuestTargetIndex + 1) % ROOM_3D_VOCAB_OBJECTS.length;
        this.currentQuestTargetIndex = nextIdx;
      }

      const targetObj = ROOM_3D_VOCAB_OBJECTS[this.currentQuestTargetIndex];
      const bannerEl = document.getElementById('js-quest-banner');
      const promptEl = document.getElementById('js-quest-prompt');
      const progressEl = document.getElementById('js-quest-progress');

      if (bannerEl) bannerEl.classList.remove('is-correct');
      if (promptEl) {
        promptEl.innerHTML = `Hãy xoay phòng 3D và click vào: <strong>"${targetObj.questClueVi}"</strong>`;
      }
      if (progressEl) {
        progressEl.textContent = `Đã tìm: ${this.foundObjectsSet.size} / ${ROOM_3D_VOCAB_OBJECTS.length} đồ vật`;
      }
    }

    handle3DObjectSelected(index, animateCamera = true) {
      const obj = ROOM_3D_VOCAB_OBJECTS[index] || ROOM_3D_VOCAB_OBJECTS[0];
      this.activeVocabIndex = obj.index;

      // Speak the English word aloud immediately!
      this.audio.speakEnglish(obj.word, 0.92);

      // Bounce the 3D object in the room!
      const objGroup = this.roomObjectGroups[obj.index];
      if (objGroup) {
        const baseY = objGroup.position.y;
        gsap.fromTo(
          objGroup.position,
          { y: baseY + 28 },
          { y: baseY, duration: 0.65, ease: 'bounce.out' }
        );
      }

      // Check if player is in Hunt Mode and clicked the requested 3D target!
      const bannerEl = document.getElementById('js-quest-banner');
      const promptEl = document.getElementById('js-quest-prompt');
      const progressEl = document.getElementById('js-quest-progress');

      if (this.isHuntMode) {
        if (obj.index === this.currentQuestTargetIndex) {
          this.foundObjectsSet.add(obj.index);
          this.awardXP(50, `FOUND "${obj.word.toUpperCase()}"!`);
          if (bannerEl) bannerEl.classList.add('is-correct');
          if (promptEl) {
            promptEl.innerHTML = `🎉 CHÍNH XÁC! <strong>${obj.word} (${obj.ipa})</strong> — ${obj.meaning}. Chuẩn bị sang đồ vật tiếp theo...`;
          }
          if (progressEl) {
            progressEl.textContent = `Đã tìm: ${this.foundObjectsSet.size} / ${ROOM_3D_VOCAB_OBJECTS.length} đồ vật`;
          }
          clearTimeout(this._nextQuestTimer);
          this._nextQuestTimer = setTimeout(() => {
            this.pickNew3DQuestTarget();
          }, 2600);
        } else {
          // Player clicked a different object: still teach them the word, and remind them of current target
          this.awardXP(10, `LEARNED "${obj.word.toUpperCase()}"`);
        }
      } else {
        this.awardXP(15, `EXPLORED "${obj.word.toUpperCase()}"`);
      }

      // Update active pin & quicklist buttons
      this.hotspotPins.forEach((p, idx) => {
        p.el.classList.toggle('is-active', idx === obj.index);
      });
      document.querySelectorAll('#js-hotspot-buttons .filter-pill').forEach((btn) => {
        btn.classList.toggle('is-active', parseInt(btn.getAttribute('data-hotspot'), 10) === obj.index);
      });

      // Update Vocabulary Card DOM
      const catEl = document.getElementById('js-vocab-cat');
      const wordEl = document.getElementById('js-vocab-word');
      const ipaEl = document.getElementById('js-vocab-ipa');
      const meanEl = document.getElementById('js-vocab-meaning');
      const enEl = document.getElementById('js-vocab-en');
      const viEl = document.getElementById('js-vocab-vi');

      if (catEl) catEl.textContent = obj.category;
      if (wordEl) wordEl.textContent = obj.word;
      if (ipaEl) ipaEl.textContent = obj.ipa;
      if (meanEl) meanEl.innerHTML = `<strong>Nghĩa:</strong> ${obj.meaning}`;
      if (enEl) enEl.innerHTML = `"${obj.exampleEn}"`;
      if (viEl) viEl.textContent = `"${obj.exampleVi}"`;

      if (animateCamera) {
        gsap.to(this.camera.position, {
          x: obj.camPos.x,
          y: obj.camPos.y,
          z: obj.camPos.z,
          duration: 1.15,
          ease: 'power3.inOut',
          overwrite: true
        });
        gsap.to(this.orbitControls.target, {
          x: obj.camTarget.x,
          y: obj.camTarget.y,
          z: obj.camTarget.z,
          duration: 1.15,
          ease: 'power3.inOut',
          overwrite: true
        });
      }
    }

    update3DHotspotPins() {
      const tempV = new THREE.Vector3();

      this.hotspotPins.forEach(({ el, data }) => {
        tempV.copy(data.pos3D);
        tempV.project(this.camera);
        const sx = (tempV.x * 0.5 + 0.5) * this.width;
        const sy = (-(tempV.y * 0.5) + 0.5) * this.height;

        if (tempV.z < 1.0) {
          el.style.transform = `translate3d(${sx}px, ${sy}px, 0)`;
          el.style.opacity = '1';
          el.style.pointerEvents = 'auto';
        } else {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
        }
      });
    }

    /* ------------------------------------------------------------------------
       F. TAB 03: ĐẤU TRƯỜNG PHẢN XẠ & GHÉP CÂU (QUIZ + SCRAMBLE + 3D PEEL CARDS)
       ------------------------------------------------------------------------ */
    initCaseStudyPeelScene() {
      this.caseRoot = new THREE.Group();
      this.caseRoot.visible = false;
      this.scene.add(this.caseRoot);

      this.peelPlanes = [];
      const peelGeo = new THREE.PlaneGeometry(1, 1, 24, 24);

      for (let i = 0; i < 4; i++) {
        const mission = ENGLISH_MISSIONS[i];
        const tex = createMissionCardTexture(mission, i);
        const mat = new THREE.ShaderMaterial({
          vertexShader: PEEL_CARD_VERT,
          fragmentShader: PEEL_CARD_FRAG,
          side: THREE.DoubleSide,
          uniforms: {
            u_map: { value: tex },
            u_peelProgress: { value: 1.1 },
            u_innerY: { value: 0.0 },
            u_time: { value: 0 }
          }
        });

        const mesh = new THREE.Mesh(peelGeo, mat);
        this.caseRoot.add(mesh);
        this.peelPlanes.push({ mesh, mat, index: i });
      }
      this.layoutCaseStudyPlanes();
    }

    layoutCaseStudyPlanes() {
      const isDesktop = this.width >= 1024;
      const planeW = isDesktop ? Math.min(this.width * 0.46, 680) : Math.min(this.width * 0.82, 640);
      const planeH = planeW * 0.64;
      const gapY = planeH + 110;
      const offsetX = isDesktop ? this.width * 0.19 : 0;

      this.peelPlanes.forEach((item, idx) => {
        item.mesh.scale.set(planeW, planeH, 1);
        item.mesh.position.set(offsetX, -idx * gapY - 20, 0);
      });

      this.caseMaxScroll = (this.peelPlanes.length - 1) * gapY + 180;
    }

    initQuizAndScrambleGames() {
      this.renderQuizQuestion(0);
      this.renderScrambleSentence(0);
    }

    renderQuizQuestion(idx) {
      this.quizIndex = idx % QUIZ_QUESTIONS.length;
      this.quizAnswered = false;
      const q = QUIZ_QUESTIONS[this.quizIndex];

      const topicEl = document.getElementById('js-quiz-topic');
      const promptEl = document.getElementById('js-quiz-prompt');
      const optionsEl = document.getElementById('js-quiz-options');
      const feedbackEl = document.getElementById('js-quiz-feedback');

      if (topicEl) topicEl.textContent = q.topic;
      if (promptEl) promptEl.innerHTML = q.promptVi;
      if (feedbackEl) {
        feedbackEl.className = 'arena-feedback';
        feedbackEl.textContent = 'Chọn 1 trong 4 đáp án bên trên (hoặc bấm 🔊 Nghe Đọc Từ)!';
      }

      if (optionsEl) {
        optionsEl.innerHTML = '';
        q.options.forEach((opt, oIdx) => {
          const btn = document.createElement('button');
          btn.className = 'quiz-option-btn';
          btn.innerHTML = `<span>${opt.word}</span><span class="ipa">${opt.ipa}</span>`;
          btn.addEventListener('click', () => {
            if (this.quizAnswered) return;
            this.audio.speakEnglish(opt.word, 0.94);

            if (oIdx === q.correctIndex) {
              this.quizAnswered = true;
              btn.classList.add('is-correct');
              if (feedbackEl) {
                feedbackEl.className = 'arena-feedback is-success';
                feedbackEl.textContent = `🎉 Chính xác! ${q.explanation}`;
              }
              this.awardXP(30, `CORRECT: ${opt.word.toUpperCase()}`);
            } else {
              btn.classList.add('is-wrong');
              this.resetStreak();
              if (feedbackEl) {
                feedbackEl.className = 'arena-feedback is-error';
                feedbackEl.textContent = `Chưa đúng rồi! Hãy thử chọn đáp án khác nhé.`;
              }
            }
          });
          optionsEl.appendChild(btn);
        });
      }
    }

    renderScrambleSentence(idx) {
      this.scrambleIndex = idx % SCRAMBLE_SENTENCES.length;
      const s = SCRAMBLE_SENTENCES[this.scrambleIndex];
      this.placedWords = [];

      // Deterministic shuffle so words are always scrambled
      this.bankWords = s.words.map((w, i) => ({ word: w, id: i, used: false }));
      for (let i = this.bankWords.length - 1; i > 0; i--) {
        const j = (i * 3 + 1) % (i + 1);
        const tmp = this.bankWords[i];
        this.bankWords[i] = this.bankWords[j];
        this.bankWords[j] = tmp;
      }

      const viEl = document.getElementById('js-scramble-vi');
      const feedbackEl = document.getElementById('js-scramble-feedback');
      if (viEl) viEl.textContent = s.vi;
      if (feedbackEl) {
        feedbackEl.className = 'arena-feedback';
        feedbackEl.textContent = 'Bấm vào các thẻ từ tiếng Anh bên dưới theo đúng thứ tự ngữ pháp!';
      }

      this.updateScrambleDOM();
    }

    updateScrambleDOM() {
      const s = SCRAMBLE_SENTENCES[this.scrambleIndex];
      const answerZone = document.getElementById('js-scramble-answer');
      const bankZone = document.getElementById('js-scramble-bank');
      const feedbackEl = document.getElementById('js-scramble-feedback');
      if (!answerZone || !bankZone) return;

      answerZone.innerHTML = '';
      bankZone.innerHTML = '';

      this.placedWords.forEach((item, pIdx) => {
        const chip = document.createElement('button');
        chip.className = 'word-chip is-placed';
        chip.textContent = item.word;
        chip.addEventListener('click', () => {
          item.used = false;
          this.placedWords.splice(pIdx, 1);
          this.audio.playRatchet();
          this.updateScrambleDOM();
        });
        answerZone.appendChild(chip);
      });

      this.bankWords.forEach((item) => {
        if (item.used) return;
        const chip = document.createElement('button');
        chip.className = 'word-chip';
        chip.textContent = item.word;
        chip.addEventListener('click', () => {
          item.used = true;
          this.placedWords.push(item);
          this.audio.speakEnglish(item.word.replace(/[.?]/g, ''), 1.0);
          this.updateScrambleDOM();

          if (this.placedWords.length === s.words.length) {
            const candidate = this.placedWords.map((w) => w.word).join(' ');
            if (candidate === s.fullEn) {
              if (feedbackEl) {
                feedbackEl.className = 'arena-feedback is-success';
                feedbackEl.textContent = `🎉 Tuyệt vời! Câu hoàn chỉnh: "${s.fullEn}"`;
              }
              this.awardXP(60, 'SENTENCE MASTER!');
              setTimeout(() => this.audio.speakEnglish(s.fullEn, 0.94), 350);
            } else {
              if (feedbackEl) {
                feedbackEl.className = 'arena-feedback is-error';
                feedbackEl.textContent = 'Thứ tự từ chưa chuẩn lắm! Bấm vào từ trên khung để xếp lại nhé.';
              }
              this.resetStreak();
            }
          }
        });
        bankZone.appendChild(chip);
      });
    }

    initPostProcessing() {
      this.postScene = new THREE.Scene();
      this.postCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      this.postMaterial = new THREE.ShaderMaterial({
        vertexShader: COMMON_VERTEX_2D,
        fragmentShader: POST_SCREEN_FX_FRAG,
        uniforms: {
          tDiffuse: { value: this.sceneRT.texture },
          uFluidTexture: { value: this.fluidRT_A.texture },
          u_time: { value: 0 },
          u_maxDistort: { value: 3.0 },
          u_bendAmount: { value: -0.12 },
          u_vignetteStrength: { value: 0.05 },
          u_imageDistortion: { value: 0.007 }
        }
      });

      const postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMaterial);
      this.postScene.add(postQuad);
    }

    /* ------------------------------------------------------------------------
       G. VIEW SWITCHING & EVENTS
       ------------------------------------------------------------------------ */
    switchView(targetView, clickedMission = null) {
      this.currentView = targetView;
      this.audio.playHover();

      if (this.lensFxEnabled) {
        gsap.fromTo(
          this.postMaterial.uniforms.u_maxDistort,
          { value: 1.4 },
          { value: 0.18, duration: 0.9, ease: 'expo.out' }
        );
      }

      document.querySelectorAll('.nav-item').forEach((el) => {
        el.classList.toggle('is-active', el.getAttribute('data-view-switch') === targetView);
      });

      document.querySelectorAll('.view-ui').forEach((sec) => {
        sec.classList.remove('is-visible');
      });
      const activeSection = document.getElementById(`view-${targetView}`);
      if (activeSection) activeSection.classList.add('is-visible');

      this.projectsRoot.visible = targetView === 'projects';
      this.roomRoot.visible = targetView === 'room';
      this.caseRoot.visible = targetView === 'case';

      const modeEl = document.getElementById('js-hud-mode');
      const cursorLabel = document.getElementById('js-cursor-label');

      if (targetView === 'projects') {
        this.orbitControls.enabled = false;
        if (modeEl) modeEl.textContent = 'SẢNH CHỦ ĐỀ 3D';
        if (cursorLabel) cursorLabel.textContent = 'KÉO';
        gsap.to(this.camera.position, { x: 0, y: 0, z: this.camZ, duration: 1.0, ease: 'expo.out', overwrite: true });
        gsap.to(this.camera.rotation, { x: 0, y: 0, z: 0, duration: 1.0, ease: 'expo.out', overwrite: true });
      } else if (targetView === 'room') {
        this.orbitControls.enabled = true;
        if (modeEl) modeEl.textContent = 'PHÒNG SĂN TỪ VỰNG 3D (XOAY TỰ DO)';
        if (cursorLabel) cursorLabel.textContent = 'XOAY 3D';
        gsap.to(this.camera.position, { x: 420, y: 540, z: 1220, duration: 1.2, ease: 'power3.out', overwrite: true });
        gsap.to(this.orbitControls.target, { x: 0, y: 20, z: -20, duration: 1.2, ease: 'power3.out', overwrite: true });
      } else if (targetView === 'case') {
        this.orbitControls.enabled = false;
        if (modeEl) modeEl.textContent = 'ĐẤU TRƯỜNG PHẢN XẠ TIẾNG ANH';
        if (cursorLabel) cursorLabel.textContent = 'CHỌN';
        this.caseScrollPos = 0;
        this.caseSmoothScrollPos = 0;
        gsap.to(this.camera.position, { x: 0, y: 0, z: this.camZ, duration: 0.9, ease: 'expo.out', overwrite: true });
        gsap.to(this.camera.rotation, { x: 0, y: 0, z: 0, duration: 0.9, ease: 'expo.out', overwrite: true });

        if (clickedMission) {
          const mIdx = ENGLISH_MISSIONS.indexOf(clickedMission);
          if (mIdx >= 0) this.renderQuizQuestion(mIdx);
        }
      }
    }

    bindEvents() {
      const loader = document.getElementById('js-loader');
      const pupils = document.querySelectorAll('.pupil');

      document.querySelectorAll('.js-enter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          const withAudio = btn.getAttribute('data-audio') !== 'false';
          this.audio.init(withAudio);
          this.audio.playHover();
          loader.classList.add('is-hidden');

          gsap.to(this.postMaterial.uniforms.u_maxDistort, {
            value: 0.18,
            duration: 1.5,
            ease: 'expo.out'
          });
        });
      });

      document.querySelectorAll('[data-view-switch]').forEach((btn) => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          const view = btn.getAttribute('data-view-switch');
          this.switchView(view);
        });
      });

      // Filter pills on Sảnh Chủ Đề
      document.querySelectorAll('#js-filters .filter-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          document.querySelectorAll('#js-filters .filter-pill').forEach((p) => p.classList.remove('is-active'));
          pill.classList.add('is-active');
          this.audio.playHover();
          const cat = pill.getAttribute('data-filter');
          this.layoutProjectCards(cat, true);
        });
      });

      // 3D Room Quicklist Object Buttons (`①`–`⑧`)
      document.querySelectorAll('#js-hotspot-buttons .filter-pill').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = parseInt(btn.getAttribute('data-hotspot'), 10);
          this.handle3DObjectSelected(idx, true);
        });
      });

      // Pronunciation Buttons inside 3D Room Vocabulary Card
      const speakWordBtn = document.getElementById('js-speak-word-btn');
      const speakSentenceBtn = document.getElementById('js-speak-sentence-btn');
      if (speakWordBtn) {
        speakWordBtn.addEventListener('click', () => {
          const obj = ROOM_3D_VOCAB_OBJECTS[this.activeVocabIndex];
          if (obj) this.audio.speakEnglish(obj.word, 0.88);
        });
      }
      if (speakSentenceBtn) {
        speakSentenceBtn.addEventListener('click', () => {
          const obj = ROOM_3D_VOCAB_OBJECTS[this.activeVocabIndex];
          if (obj) this.audio.speakEnglish(obj.exampleEn, 0.94);
        });
      }

      // 3D Quest Hint & Next Quest Buttons
      const questHintBtn = document.getElementById('js-quest-hint-btn');
      const questNextBtn = document.getElementById('js-quest-next-btn');
      if (questHintBtn) {
        questHintBtn.addEventListener('click', () => {
          const targetObj = ROOM_3D_VOCAB_OBJECTS[this.currentQuestTargetIndex];
          if (targetObj) this.audio.speakEnglish(targetObj.questClueEn, 0.92);
        });
      }
      if (questNextBtn) {
        questNextBtn.addEventListener('click', () => {
          this.audio.playRatchet();
          this.pickNew3DQuestTarget();
        });
      }

      // 3D Room Mode Switcher (Hunt Mode vs Explore Mode)
      const modeHuntBtn = document.getElementById('js-mode-hunt');
      const modeExploreBtn = document.getElementById('js-mode-explore');
      const questBanner = document.getElementById('js-quest-banner');
      if (modeHuntBtn && modeExploreBtn) {
        modeHuntBtn.addEventListener('click', () => {
          this.isHuntMode = true;
          modeHuntBtn.classList.add('is-active');
          modeExploreBtn.classList.remove('is-active');
          if (questBanner) questBanner.style.display = 'flex';
        });
        modeExploreBtn.addEventListener('click', () => {
          this.isHuntMode = false;
          modeExploreBtn.classList.add('is-active');
          modeHuntBtn.classList.remove('is-active');
          if (questBanner) questBanner.style.display = 'none';
        });
      }

      // 3D Room Camera Presets, Zoom & Auto-Rotate
      const viewResetBtn = document.getElementById('js-view-reset');
      const viewTopBtn = document.getElementById('js-view-top');
      const viewSideBtn = document.getElementById('js-view-side');
      const zoomInBtn = document.getElementById('js-zoom-in');
      const zoomOutBtn = document.getElementById('js-zoom-out');
      const autoRotateBtn = document.getElementById('js-autorotate-btn');

      if (viewResetBtn) {
        viewResetBtn.addEventListener('click', () => {
          gsap.to(this.camera.position, { x: 420, y: 540, z: 1220, duration: 1.15, ease: 'power3.inOut', overwrite: true });
          gsap.to(this.orbitControls.target, { x: 0, y: 20, z: -20, duration: 1.15, ease: 'power3.inOut', overwrite: true });
        });
      }
      if (viewTopBtn) {
        viewTopBtn.addEventListener('click', () => {
          gsap.to(this.camera.position, { x: 0, y: 1250, z: 220, duration: 1.15, ease: 'power3.inOut', overwrite: true });
          gsap.to(this.orbitControls.target, { x: 0, y: 0, z: 0, duration: 1.15, ease: 'power3.inOut', overwrite: true });
        });
      }
      if (viewSideBtn) {
        viewSideBtn.addEventListener('click', () => {
          gsap.to(this.camera.position, { x: 60, y: 310, z: 680, duration: 1.15, ease: 'power3.inOut', overwrite: true });
          gsap.to(this.orbitControls.target, { x: 15, y: 15, z: 15, duration: 1.15, ease: 'power3.inOut', overwrite: true });
        });
      }
      if (zoomInBtn) {
        zoomInBtn.addEventListener('click', () => {
          const dir = new THREE.Vector3().subVectors(this.orbitControls.target, this.camera.position).multiplyScalar(0.26);
          gsap.to(this.camera.position, {
            x: this.camera.position.x + dir.x,
            y: this.camera.position.y + dir.y,
            z: this.camera.position.z + dir.z,
            duration: 0.4,
            ease: 'power2.out'
          });
        });
      }
      if (zoomOutBtn) {
        zoomOutBtn.addEventListener('click', () => {
          const dir = new THREE.Vector3().subVectors(this.camera.position, this.orbitControls.target).multiplyScalar(0.3);
          gsap.to(this.camera.position, {
            x: this.camera.position.x + dir.x,
            y: this.camera.position.y + dir.y,
            z: this.camera.position.z + dir.z,
            duration: 0.4,
            ease: 'power2.out'
          });
        });
      }
      if (autoRotateBtn) {
        autoRotateBtn.addEventListener('click', () => {
          this.orbitControls.autoRotate = !this.orbitControls.autoRotate;
          autoRotateBtn.classList.toggle('is-active', this.orbitControls.autoRotate);
          autoRotateBtn.textContent = this.orbitControls.autoRotate ? 'Tự Xoay Phòng: BẬT' : 'Tự Xoay Phòng: TẮT';
        });
      }

      // Arena Tabs (Speed Quiz vs Sentence Scramble)
      const tabQuiz = document.getElementById('js-tab-quiz');
      const tabScramble = document.getElementById('js-tab-scramble');
      const bodyQuiz = document.getElementById('js-arena-quiz');
      const bodyScramble = document.getElementById('js-arena-scramble');

      if (tabQuiz && tabScramble && bodyQuiz && bodyScramble) {
        tabQuiz.addEventListener('click', () => {
          tabQuiz.classList.add('is-active');
          tabScramble.classList.remove('is-active');
          bodyQuiz.classList.remove('is-hidden');
          bodyScramble.classList.add('is-hidden');
          this.audio.playRatchet();
        });
        tabScramble.addEventListener('click', () => {
          tabScramble.classList.add('is-active');
          tabQuiz.classList.remove('is-active');
          bodyScramble.classList.remove('is-hidden');
          bodyQuiz.classList.add('is-hidden');
          this.audio.playRatchet();
        });
      }

      // Arena Quiz & Scramble Controls
      const quizListenBtn = document.getElementById('js-quiz-listen-btn');
      const quizNextBtn = document.getElementById('js-quiz-next-btn');
      const scrambleListenBtn = document.getElementById('js-scramble-listen-btn');
      const scrambleNextBtn = document.getElementById('js-scramble-next-btn');
      const scrambleResetBtn = document.getElementById('js-scramble-reset-btn');

      if (quizListenBtn) {
        quizListenBtn.addEventListener('click', () => {
          const q = QUIZ_QUESTIONS[this.quizIndex];
          if (q) this.audio.speakEnglish(q.wordToSpeak, 0.9);
        });
      }
      if (quizNextBtn) {
        quizNextBtn.addEventListener('click', () => {
          this.audio.playHover();
          this.renderQuizQuestion(this.quizIndex + 1);
        });
      }
      if (scrambleListenBtn) {
        scrambleListenBtn.addEventListener('click', () => {
          const s = SCRAMBLE_SENTENCES[this.scrambleIndex];
          if (s) this.audio.speakEnglish(s.fullEn, 0.92);
        });
      }
      if (scrambleNextBtn) {
        scrambleNextBtn.addEventListener('click', () => {
          this.audio.playHover();
          this.renderScrambleSentence(this.scrambleIndex + 1);
        });
      }
      if (scrambleResetBtn) {
        scrambleResetBtn.addEventListener('click', () => {
          this.audio.playRatchet();
          this.renderScrambleSentence(this.scrambleIndex);
        });
      }

      // Lens FX & Mute toggles
      const shaderToggle = document.getElementById('js-shader-toggle');
      if (shaderToggle) {
        shaderToggle.addEventListener('click', () => {
          this.lensFxEnabled = !this.lensFxEnabled;
          this.audio.playRatchet();
          const dot = document.getElementById('js-lens-dot');
          if (dot) dot.classList.toggle('is-on', this.lensFxEnabled);
          gsap.to(this.postMaterial.uniforms.u_maxDistort, {
            value: this.lensFxEnabled ? 0.18 : 0.0,
            duration: 0.45
          });
        });
      }

      const muteBtn = document.getElementById('js-mute-btn');
      if (muteBtn) {
        muteBtn.addEventListener('click', () => this.audio.toggleMute());
      }
      const headerMusicBtn = document.getElementById('js-header-music-btn');
      if (headerMusicBtn) {
        headerMusicBtn.addEventListener('click', () => this.audio.toggleMute());
      }

      // Wheel scrolling
      window.addEventListener('wheel', (e) => {
        if (this.currentView === 'projects') {
          this.scrollPos = THREE.MathUtils.clamp(this.scrollPos + e.deltaY, 0, this.projectsHeight);
        } else if (this.currentView === 'case') {
          this.caseScrollPos = THREE.MathUtils.clamp(this.caseScrollPos + e.deltaY, 0, this.caseMaxScroll);
        }
      }, { passive: true });

      const cursorEl = document.getElementById('js-cursor');
      const cursorLabel = document.getElementById('js-cursor-label');

      this.hitTarget.addEventListener('pointerdown', (e) => {
        this.isPointerDown = true;
        this.isDragging = false;
        this.dragStartX = e.clientX;
        this.dragStartY = e.clientY;
        this.dragPrevY = e.clientY;
        if (cursorEl) cursorEl.classList.add('is-dragging');
        if (cursorLabel) cursorLabel.textContent = this.currentView === 'room' ? 'XOAY 3D' : 'KÉO';
      });

      window.addEventListener('pointermove', (e) => {
        this.cursorPx.x = e.clientX;
        this.cursorPx.y = e.clientY;

        const nx = (e.clientX / this.width) * 2 - 1;
        const ny = -(e.clientY / this.height) * 2 + 1;
        this.mouseNDC.set(nx, ny);

        const uvX = e.clientX / this.width;
        const uvY = 1.0 - e.clientY / this.height;
        this.mouseVel.set(uvX - this.mouseUV.x, uvY - this.mouseUV.y);
        this.mouseUV.set(uvX, uvY);

        if (!loader.classList.contains('is-hidden')) {
          pupils.forEach((pupil) => {
            const rect = pupil.parentElement.getBoundingClientRect();
            const ex = rect.left + rect.width / 2;
            const ey = rect.top + rect.height / 2;
            const angle = Math.atan2(e.clientY - ey, e.clientX - ex);
            const dist = Math.min(8, Math.hypot(e.clientX - ex, e.clientY - ey) * 0.06);
            pupil.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
          });
        }

        if (this.isPointerDown) {
          const dy = this.dragPrevY - e.clientY;
          if (Math.hypot(e.clientX - this.dragStartX, e.clientY - this.dragStartY) > 5) {
            this.isDragging = true;
          }
          if (this.currentView === 'projects') {
            this.scrollPos = THREE.MathUtils.clamp(this.scrollPos + dy * 1.5, 0, this.projectsHeight);
          } else if (this.currentView === 'case') {
            this.caseScrollPos = THREE.MathUtils.clamp(this.caseScrollPos + dy * 1.5, 0, this.caseMaxScroll);
          }
          this.dragPrevY = e.clientY;
        }
      });

      window.addEventListener('pointerup', () => {
        if (this.isPointerDown && !this.isDragging) {
          if (this.currentView === 'projects' && this.hoveredCard) {
            // If user clicks Mission #02 ("Cozy 3D Studio & Home") or #01, open 3D Word Hunter Room or Quiz Arena!
            if (this.hoveredCard.project.category === 'room3d' || this.hoveredCard.project.id === '01') {
              this.switchView('room');
            } else {
              this.switchView('case', this.hoveredCard.project);
            }
          } else if (this.currentView === 'room') {
            // Direct 3D Raycast click on any 3D object mesh inside the room!
            this.raycaster.setFromCamera(this.mouseNDC, this.camera);
            const hits = this.raycaster.intersectObjects(this.roomClickableMeshes, false);
            if (hits.length > 0) {
              const vIdx = hits[0].object.userData.vocabIndex;
              if (typeof vIdx === 'number') {
                this.handle3DObjectSelected(vIdx, true);
              }
            }
          }
        }
        this.isPointerDown = false;
        if (cursorEl) cursorEl.classList.remove('is-dragging');
      });

      document.querySelectorAll('[data-cursor]').forEach((el) => {
        el.addEventListener('mouseenter', () => {
          if (cursorEl) cursorEl.classList.add('is-ui-hover');
        });
        el.addEventListener('mouseleave', () => {
          if (cursorEl) cursorEl.classList.remove('is-ui-hover');
        });
      });

      window.addEventListener('resize', () => this.onResize());
    }

    onResize() {
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.isTouchOrMobile = window.matchMedia('(hover: none), (pointer: coarse), (max-width: 900px)').matches;
      const cEl = document.getElementById('js-cursor');
      if (cEl) cEl.style.display = this.isTouchOrMobile ? 'none' : '';
      this.renderer.setSize(this.width, this.height);
      this.sceneRT.setSize(this.width * this.dpr, this.height * this.dpr);

      this.camera.aspect = this.width / this.height;
      this.camera.fov = 2 * Math.atan(this.height / 2 / this.camZ) * (180 / Math.PI);
      this.camera.updateProjectionMatrix();

      const activeFilter = document.querySelector('#js-filters .filter-pill.is-active')?.getAttribute('data-filter') || 'all';
      this.layoutProjectCards(activeFilter, false);
      this.layoutCaseStudyPlanes();
    }

    /* ------------------------------------------------------------------------
       H. UNIFIED RENDER LOOP (`onRaf`)
       ------------------------------------------------------------------------ */
    onRaf() {
      const elapsed = this.clock.getElapsedTime();

      this.smoothMouse.x += 0.075 * (this.mouseNDC.x - this.smoothMouse.x);
      this.smoothMouse.y += 0.075 * (this.mouseNDC.y - this.smoothMouse.y);
      this.smoothMouse2.x += 0.02 * (this.mouseNDC.x - this.smoothMouse2.x);
      this.smoothMouse2.y += 0.02 * (this.mouseNDC.y - this.smoothMouse2.y);

      if (!this.isTouchOrMobile) {
        this.cursorCirclePx.x += 0.18 * (this.cursorPx.x - this.cursorCirclePx.x);
        this.cursorCirclePx.y += 0.18 * (this.cursorPx.y - this.cursorCirclePx.y);
        const dotEl = document.getElementById('js-cursor-dot');
        const circleEl = document.getElementById('js-cursor-circle');
        if (dotEl && circleEl) {
          dotEl.style.transform = `translate3d(${this.cursorPx.x}px, ${this.cursorPx.y}px, 0)`;
          circleEl.style.transform = `translate3d(${this.cursorCirclePx.x}px, ${this.cursorCirclePx.y}px, 0)`;
        }
      }

      this.stepFluidSimulation();

      if (this.currentView === 'projects') {
        this.updateProjectsView(elapsed);
      } else if (this.currentView === 'room') {
        this.update3DRoomView();
      } else if (this.currentView === 'case') {
        this.updateCaseStudyView(elapsed);
      }

      this.postMaterial.uniforms.u_time.value = elapsed;
      this.postMaterial.uniforms.uFluidTexture.value = this.fluidRT_A.texture;

      this.renderer.setRenderTarget(this.sceneRT);
      this.renderer.render(this.scene, this.camera);
      this.renderer.setRenderTarget(null);
      this.renderer.render(this.postScene, this.postCamera);
    }

    updateProjectsView(elapsed) {
      this.smoothScrollPos += 0.05 * (this.scrollPos - this.smoothScrollPos);
      this.cardsContainer.position.y = this.smoothScrollPos;

      const scrollDelta = 0.0005 * (this.scrollPos - this.smoothScrollPos);
      this.smoothScrollDelta = THREE.MathUtils.lerp(scrollDelta, 0, 0.01);
      this.velocity += 0.075 * (this.smoothScrollDelta - this.velocity);

      const pct = Math.round((this.smoothScrollPos / Math.max(1, this.projectsHeight)) * 100);
      const fillEl = document.getElementById('js-scroll-fill');
      const pctEl = document.getElementById('js-scroll-pct');
      const velEl = document.getElementById('js-hud-vel');
      if (fillEl) fillEl.style.height = `${Math.max(12, pct)}%`;
      if (pctEl) pctEl.textContent = `${String(pct).padStart(2, '0')}%`;
      if (velEl) velEl.textContent = Math.abs(this.velocity * 100).toFixed(2);

      const brownianX = Math.sin(elapsed * 0.55) * 12;
      const brownianY = Math.cos(elapsed * 0.42) * 9;
      this.camera.position.x = brownianX + this.smoothMouse.x * 65;
      this.camera.position.y = brownianY + this.smoothMouse.y * 40;
      this.camera.rotation.y = -this.smoothMouse.x * 0.038;
      this.camera.rotation.x = this.smoothMouse.y * 0.028;
      this.camera.rotation.z = -0.045 * (this.smoothMouse.x - this.smoothMouse2.x);

      this.raycaster.setFromCamera(this.mouseNDC, this.camera);
      const activeThumbMeshes = [];

      this.projectCards.forEach((card) => {
        if (!card.group.visible) return;
        card.thumbMat.uniforms.u_time.value = elapsed;
        card.labelMat.uniforms.u_time.value = elapsed;
        card.thumbMat.uniforms.u_fluidTex.value = this.fluidRT_A.texture;
        card.labelMat.uniforms.u_fluidTex.value = this.fluidRT_A.texture;
        activeThumbMeshes.push(card.thumbMesh);
      });

      const hits = this.raycaster.intersectObjects(activeThumbMeshes, false);
      const cursorEl = document.getElementById('js-cursor');
      const cursorLabel = document.getElementById('js-cursor-label');

      if (hits.length > 0 && !this.isDragging) {
        const hitGroup = hits[0].object.userData.parentCard;
        const matchedCard = this.projectCards.find((c) => c.group === hitGroup);
        if (matchedCard && this.hoveredCard !== matchedCard) {
          if (this.hoveredCard) {
            gsap.to(this.hoveredCard.thumbMat.uniforms.u_innerScale, { value: 1.0, duration: 0.35, ease: 'power2.out' });
          }
          this.hoveredCard = matchedCard;
          this.audio.playHover();
          gsap.to(matchedCard.thumbMat.uniforms.u_innerScale, { value: 1.08, duration: 0.35, ease: 'power2.out' });
          if (cursorEl) cursorEl.classList.add('is-card-hover');
          if (cursorLabel) cursorLabel.textContent = 'PLAY';
        }
      } else if (this.hoveredCard) {
        gsap.to(this.hoveredCard.thumbMat.uniforms.u_innerScale, { value: 1.0, duration: 0.35, ease: 'power2.out' });
        this.hoveredCard = null;
        if (cursorEl) cursorEl.classList.remove('is-card-hover');
        if (cursorLabel) cursorLabel.textContent = 'KÉO';
      }

      const dummy = new THREE.Object3D();
      const velBoost = 1 + Math.abs(this.velocity) * 28;
      for (let i = 0; i < this.butterflyCount; i++) {
        const b = this.butterflyData[i];
        b.y += b.speed * velBoost;
        b.x += Math.sin(elapsed * 2.0 + b.phase) * 1.4;
        if (b.y > 750) b.y = -750;

        dummy.position.set(b.x, b.y, b.z);
        dummy.rotation.set(
          Math.sin(elapsed * 8.0 + b.phase) * 0.65,
          Math.cos(elapsed * 1.5 + b.phase) * 0.4,
          Math.sin(elapsed * 6.0 + b.phase) * 0.3
        );
        const flapScale = 0.6 + Math.abs(Math.sin(elapsed * 11.0 + b.phase)) * 0.6;
        dummy.scale.set(1, flapScale, 1);
        dummy.updateMatrix();
        this.butterfliesMesh.setMatrixAt(i, dummy.matrix);
      }
      this.butterfliesMesh.instanceMatrix.needsUpdate = true;
    }

    update3DRoomView() {
      this.orbitControls.update();
      this.update3DHotspotPins();
    }

    updateCaseStudyView(elapsed) {
      this.caseSmoothScrollPos += 0.06 * (this.caseScrollPos - this.caseSmoothScrollPos);
      this.caseRoot.position.y = this.caseSmoothScrollPos;

      this.peelPlanes.forEach((item) => {
        item.mat.uniforms.u_time.value = elapsed;
        const worldY = item.mesh.position.y + this.caseSmoothScrollPos;
        const normY = (worldY + this.height * 0.45) / (this.height * 0.85);
        item.mat.uniforms.u_peelProgress.value = THREE.MathUtils.clamp(normY * 1.35, 0.05, 1.5);
        item.mat.uniforms.u_innerY.value = THREE.MathUtils.clamp(worldY / this.height, -1, 1);
      });
    }
  }

  window.addEventListener('DOMContentLoaded', () => {
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        window.unseenApp = new Linguaverse3DEngine();
      });
    } else {
      window.unseenApp = new Linguaverse3DEngine();
    }
  });
})();
