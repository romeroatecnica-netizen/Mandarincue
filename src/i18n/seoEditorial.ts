import type { LangCode } from '../seo/constants';

export interface EditorialSeoContent {
  guideHeading: string;
  guideIntro: string;
  sections: {
    title: string;
    body: string;
  }[];
  howToName: string;
  howToSteps: { name: string; text: string }[];
  faqHeading: string;
  faqs: { q: string; a: string }[];
}

export const EDITORIAL_SEO: Record<LangCode, EditorialSeoContent> = {
  en: {
    guideHeading: 'How to learn conversational Mandarin Chinese faster by real-life situation',
    guideIntro:
      'Instead of memorizing isolated vocabulary lists that fade before your next trip or chat, situational Mandarin anchors every phrase to a concrete moment: ordering street food, catching a high-speed train, joking with friends, or handling a pharmacy visit.',
    sections: [
      {
        title: 'Why situational Mandarin beats endless flashcard lists',
        body: 'Your brain remembers language when it is tied to intention and emotion. Learning "bú yào là" (不要辣 — not spicy) while picturing a Sichuan noodle stall sticks ten times faster than drilling disconnected adjectives. Each of the 8 paths in MandarinCue groups 3 focused mini-lessons around high-frequency social triggers so you can speak right away.',
      },
      {
        title: 'Simplified Hanzi + tone-marked Pinyin + zh-CN audio together',
        body: 'Mandarin is a tonal language where pitch contour changes meaning (mā vs. mǎ). Pairing simplified characters (汉字) with color-highlighted tone Pinyin and instant zh-CN browser audio builds visual recognition and listening reflexes simultaneously without hiding the real writing system.',
      },
      {
        title: 'Active recall with quick Scene Challenges and YouTube immersion',
        body: 'After reviewing the 4 phrase cards in a lesson, test your instinct in the Scene Challenge ("What would you reply?"). Scoring points and building streaks reinforces pragmatic choice—knowing not only what words mean, but when they sound natural. Use the curated YouTube search links per lesson or load your own local YouTube ID to hear real street conversations.',
      },
      {
        title: 'Zero-backend progress, WhatsApp sharing, and printable study sheets',
        body: 'Everything runs locally in your browser via localStorage. You can encode your exact active scenario, completed lessons, and language into a compact #m= link to share on WhatsApp with a study partner, export/import JSON backups across devices, or print a clean study sheet with no ads or menus.',
      },
    ],
    howToName: 'How to practice conversational Mandarin Chinese on MandarinCue',
    howToSteps: [
      { name: 'Pick a real-life situation', text: 'Choose one of the 8 dynamic situations (Travel, Food, Friends, Shopping, Work, Doctor, Housing & Transit, or Pop Banter) or click Random Fun Scenario.' },
      { name: 'Read Hanzi, Pinyin tones, and listen', text: 'Review the 4 phrase cards with simplified characters, tone-marked Pinyin, cultural notes, and tap Listen for zh-CN audio.' },
      { name: 'Solve the Scene Challenge', text: 'Pick the most natural reply in the mini-quiz to earn points and extend your streak.' },
      { name: 'Save or share your scenario', text: 'Track 24 lessons locally, export a JSON backup, print a study sheet, or share your #m= link via WhatsApp.' },
    ],
    faqHeading: 'Frequently Asked Questions about Situational Mandarin',
    faqs: [
      {
        q: 'Can beginners start learning Mandarin Chinese by situation without knowing characters first?',
        a: 'Yes. Every phrase card displays simplified characters (汉字) right next to tone-marked Pinyin and plain translations, so beginners can speak immediately while gradually recognizing recurring characters like 我, 你, 要, and 不.',
      },
      {
        q: 'How does the zh-CN audio work if my device has no Chinese voice installed?',
        a: 'MandarinCue uses your browser’s built-in Web Speech API (zh-CN) locally. If a device lacks an offline Mandarin voice, the app notifies you gently and gives one-click curated YouTube search links for every situation and lesson.',
      },
      {
        q: 'Are any YouTube videos preloaded or tracked by a server?',
        a: 'No. MandarinCue provides safe YouTube search query links and only loads an official youtube.com/embed player locally when you paste your own valid 11-character YouTube video ID.',
      },
      {
        q: 'How do I share a specific scenario or challenge with a friend on WhatsApp?',
        a: 'Click Share on WhatsApp or Copy Share Link. MandarinCue encodes your active situation, lesson, score, and language into the #m= URL hash locally with zero backend required.',
      },
      {
        q: 'Is my progress saved if I close the browser tab?',
        a: 'Yes. Completed lessons, mastered phrases, challenge streaks, custom YouTube IDs, and personal notes are stored in browser localStorage and can be exported/imported anytime as JSON.',
      },
    ],
  },
  es: {
    guideHeading: 'Cómo aprender chino mandarín por situaciones reales sin aburrirte',
    guideIntro:
      'Memorizar listas sueltas de vocabulario suele olvidarse antes de tu primer viaje o conversación. El chino situacional conecta cada frase con una escena real: pedir comida callejera, moverte en metro, bromear con amigos o resolver una urgencia en farmacia.',
    sections: [
      {
        title: 'Por qué el chino situacional funciona mejor que las listas eternas',
        body: 'El cerebro fija expresiones cuando están ligadas a una intención práctica. Recordar «不要辣» (bú yào là — sin picante) imaginando un puesto de fideos es mucho más rápido que estudiar adjetivos aislados. Las 8 rutas de MandarinCue agrupan 24 lecciones breves para hablar desde el primer minuto.',
      },
      {
        title: 'Caracteres simplificados + Pinyin con tonos + audio zh-CN',
        body: 'En mandarín el tono cambia por completo el significado. Ver los caracteres simplificados (汉字) junto al Pinyin con marcas tonales y escuchar la pronunciación zh-CN entrena oído y vista a la vez sin ocultar la escritura real.',
      },
      {
        title: 'Retos rápidos de escena y escucha real en YouTube',
        body: 'Cada lección culmina con un reto exprés («¿Qué responderías en esta escena?») que suma puntos y racha en tiempo real. Además puedes abrir búsquedas curadas en YouTube por situación o cargar localmente un vídeo propio con su ID.',
      },
      {
        title: 'Progreso local, enlaces por WhatsApp e impresión limpia',
        body: 'Todo funciona 100 % en tu navegador con localStorage. Codifica tu lección y racha en un enlace #m= para enviarlo por WhatsApp, haz copias en JSON o imprime tu ficha de estudio sin anuncios.',
      },
    ],
    howToName: 'Cómo entrenar chino mandarín situacional en MandarinCue',
    howToSteps: [
      { name: 'Elige una situación real', text: 'Selecciona una de las 8 situaciones (Viajes, Comida, Amigos, Compras, Trabajo, Médico, Vivir fuera o Cultura pop) o pulsa Escena Aleatoria.' },
      { name: 'Practica Hanzi, Pinyin y audio', text: 'Lee las 4 tarjetas con caracteres simplificados, Pinyin tonal y nota cultural, y pulsa Escuchar (zh-CN).' },
      { name: 'Supera el Reto de Escena', text: 'Elige la respuesta más natural para sumar +25 puntos y mantener tu racha.' },
      { name: 'Guarda o comparte por WhatsApp', text: 'Exporta tu progreso en JSON, imprime la ficha o comparte tu enlace #m= por WhatsApp.' },
    ],
    faqHeading: 'Preguntas frecuentes sobre aprender chino situacional',
    faqs: [
      {
        q: '¿Puedo empezar desde cero sin saber leer caracteres chinos?',
        a: 'Sí. Todas las tarjetas muestran Pinyin con tonos y significado junto al Hanzi simplificado para que puedas comunicarte desde el primer día mientras reconoces los caracteres más frecuentes.',
      },
      {
        q: '¿Qué pasa si mi navegador no tiene voz zh-CN instalada?',
        a: 'La app comprueba window.speechSynthesis sin fallar y te muestra un aviso claro, ofreciéndote enlaces curados de YouTube por lección y situación para escuchar nativos.',
      },
      {
        q: '¿Se envían mis datos o notas a algún servidor?',
        a: 'No. Todo se guarda en tu navegador mediante localStorage y los enlaces compartidos usan el hash local #m= sin backend ni APIs de IA.',
      },
      {
        q: '¿Cómo funciona el reproductor de YouTube opcional?',
        a: 'No inventamos ni precargamos vídeos. Si pegas un ID válido de 11 caracteres o enlace de YouTube, se guarda localmente en tu navegador y muestra el reproductor oficial.',
      },
    ],
  },
  fr: {
    guideHeading: 'Comment apprendre le chinois mandarin par situations réelles efficacement',
    guideIntro:
      'Mémoriser des listes isolées lasse vite. Le mandarin situationnel associe chaque phrase à un besoin concret : commander au restaurant, prendre le métro, discuter avec des amis ou aller à la pharmacie.',
    sections: [
      {
        title: '8 situations concrètes au lieu de listes abstraites',
        body: 'Les 24 leçons couvrent voyage, street food, amis, achats, travail, santé, logement et culture pop pour parler dès le premier jour.',
      },
      {
        title: 'Hanzi simplifiés + Pinyin tonal + audio zh-CN',
        body: 'Voir les caractères avec les 4 tons du Pinyin et l’audio navigateur développe la compréhension écrite et orale en parallèle.',
      },
      {
        title: 'Défis de scène et partage WhatsApp sans serveur',
        body: 'Testez votre réflexe dans chaque mini-défi, cumulez votre série et partagez votre leçon exacte via #m= sur WhatsApp ou JSON.',
      },
    ],
    howToName: 'Comment utiliser MandarinCue',
    howToSteps: [
      { name: 'Choisir une situation', text: 'Sélectionnez l’un des 8 thèmes ou lancez une scène aléatoire.' },
      { name: 'Écouter et maîtriser', text: 'Lisez les Hanzi, le Pinyin tonal et utilisez le bouton Écouter (zh-CN).' },
      { name: 'Réussir le défi', text: 'Choisissez la réplique naturelle pour gagner +25 points.' },
    ],
    faqHeading: 'Questions fréquentes',
    faqs: [
      { q: 'Faut-il déjà connaître les caractères chinois ?', a: 'Non, chaque carte inclut le Pinyin tonal et la traduction claire à côté des Hanzi simplifiés.' },
      { q: 'Mes progrès sont-ils sauvegardés sans compte ?', a: 'Oui, tout est stocké localement dans localStorage avec export/import JSON et liens #m=.' },
    ],
  },
  de: {
    guideHeading: 'Alltagsnahes Mandarin nach Situationen schneller lernen',
    guideIntro:
      'Isolierte Vokabellisten verblassen schnell. Situatives Chinesisch verknüpft jede Redewendung mit einer realen Szene: Streetfood bestellen, Zug fahren, mit Freunden plaudern oder in der Apotheke helfen lassen.',
    sections: [
      {
        title: 'Warum Szenen statt endloser Wortlisten funktionieren',
        body: '8 Alltagssituationen mit 24 kompakten Lektionen liefern genau die Sätze, die du sofort im Gespräch brauchst.',
      },
      {
        title: 'Kurzzeichen + Ton-Pinyin + zh-CN Audio',
        body: 'Da Töne im Mandarin die Bedeutung ändern, trainierst du Schriftzeichen, Tonzeichen und Sprachausgabe gemeinsam.',
      },
      {
        title: 'Szenen-Challenges, YouTube-Suche & WhatsApp-Export',
        body: 'Mit kurzen Antwort-Challenges sammelst du Punkte und teilst Lektionen lokal über #m=-Links oder JSON-Backups.',
      },
    ],
    howToName: 'So lernst du mit MandarinCue',
    howToSteps: [
      { name: 'Situation wählen', text: 'Wähle eines von 8 Themen oder starte eine Zufallsszene.' },
      { name: 'Sätze anhören', text: 'Nutze Kurzzeichen, Ton-Pinyin und zh-CN-Sprachausgabe.' },
      { name: 'Challenge lösen', text: 'Wähle die passende Antwort für +25 Punkte und teile deinen Fortschritt.' },
    ],
    faqHeading: 'Häufige Fragen',
    faqs: [
      { q: 'Brauche ich Vorkenntnisse in chinesischen Schriftzeichen?', a: 'Nein, alle Karten zeigen Kurzzeichen zusammen mit Ton-Pinyin und direkter Übersetzung.' },
      { q: 'Werden Daten auf einen Server geladen?', a: 'Nein, der Kurs läuft zu 100 % lokal im Browser mit localStorage, JSON-Export und #m=-Links.' },
    ],
  },
  pt: {
    guideHeading: 'Como aprender mandarim conversacional por situações reais',
    guideIntro:
      'Decorar listas soltas cansa rápido. O mandarim situacional conecta cada frase a uma cena concreta: pedir comida de rua, pegar o metrô, conversar com amigos ou resolver algo na farmácia.',
    sections: [
      { title: '8 rotas práticas em vez de decoreba', body: 'São 24 lições objetivas sobre viagem, comida, amizades, compras, trabalho, saúde, moradia e cultura pop.' },
      { title: 'Hanzi simplificado + Pinyin com tons + áudio zh-CN', body: 'Treine leitura e escuta simultaneamente com marcas tonais claras e áudio direto no navegador.' },
      { title: 'Desafios rápidos e compartilhamento via WhatsApp', body: 'Responda ao desafio de cena, some pontos na sequência e compartilhe links #m= ou backups em JSON.' },
    ],
    howToName: 'Como praticar no MandarinCue',
    howToSteps: [
      { name: 'Escolha uma situação', text: 'Selecione um dos 8 cenários ou clique em Cenário Aleatório.' },
      { name: 'Ouça e domine as frases', text: 'Veja Hanzi, Pinyin tonal e notas culturais com áudio zh-CN.' },
      { name: 'Resolva o desafio', text: 'Escolha a resposta mais natural para ganhar +25 pontos.' },
    ],
    faqHeading: 'Perguntas frequentes',
    faqs: [
      { q: 'Preciso saber ler caracteres chineses antes?', a: 'Não. Todas as frases exibem Pinyin com tons e tradução junto ao Hanzi simplificado.' },
      { q: 'O progresso fica salvo sem login?', a: 'Sim, tudo fica salvo no localStorage do navegador com exportação JSON e links #m=.' },
    ],
  },
  ar: {
    guideHeading: 'كيف تتعلم الصينية المندرين أسرع حسب المواقف اليومية',
    guideIntro:
      'حفظ القوائم المجردة يُنسى بسرعة. التعلم حسب الموقف يربط كل عبارة بمشهد حقيقي: طلب الطعام، ركوب القطار، الدردشة مع الأصدقاء أو زيارة الصيدلية.',
    sections: [
      { title: 'لماذا يتفوق التعلم الموقفي على القوائم الطويلة', body: 'تغطي 8 مواقف في 24 درساً أكثر العبارات استخداماً في الحياة اليومية.' },
      { title: 'الحروف المبسطة + البينيين بالنغمات + الصوت', body: 'تساعد النغمات الأربع مع الحروف المبسطة على بناء الفهم السمعي والبصري معاً.' },
      { title: 'تحديات سريعة ومشاركة عبر واتساب دون خادم', body: 'اختبر رد فعلك في كل درس واجمع النقاط وشارك رابط #m= أو نسخة JSON.' },
    ],
    howToName: 'خطوات التعلم في MandarinCue',
    howToSteps: [
      { name: 'اختر موقفاً حقيقياً', text: 'ابدأ بأحد المواقف الثمانية أو اختر موقفاً عشوائياً.' },
      { name: 'تدرّب على البطاقات', text: 'اقرأ الحروف والبينيين واضغط استماع.' },
      { name: 'أجب عن التحدي', text: 'اختر الرد الطبيعي لربح 25 نقطة.' },
    ],
    faqHeading: 'الأسئلة الشائعة',
    faqs: [
      { q: 'هل يمكن للمبتدئين البدء دون معرفة الحروف الصينية؟', a: 'نعم، كل بطاقة تعرض البينيين بالنغمات والترجمة بجانب الحرف الصيني.' },
      { q: 'هل يُحفظ التقدم محلياً؟', a: 'نعم، في localStorage داخل المتصفح مع التصدير بصيغة JSON.' },
    ],
  },
  hi: {
    guideHeading: 'वास्तविक परिस्थितियों से मंदारिन चीनी तेज़ी से कैसे सीखें',
    guideIntro:
      'केवल शब्द-सूची रटने के बजाय हर वाक्य को एक असली पल से जोड़ें — जैसे स्ट्रीट फूड ऑर्डर करना, मेट्रो पकड़ना, दोस्तों से मज़ाक करना या दवा लेना।',
    sections: [
      { title: '8 जीवन-आधारित स्थितियाँ और 24 छोटे पाठ', body: 'यात्रा, भोजन, दोस्ती, खरीदारी, काम, आपात स्थिति, आवास और पॉप कल्चर सब कुछ एक जगह।' },
      { title: 'सरल हान्ज़ी + टोन पिनयिन + zh-CN ऑडियो', body: 'चारों टोन के चिह्नों और ऑडियो से बोलने और सुनने की समझ साथ-साथ बढ़ती है।' },
      { title: 'सीन चैलेंज और WhatsApp शेयरिंग', body: 'हर पाठ के अंत में क्विज़ हल करें, स्ट्रीक बढ़ाएँ और #m= लिंक से शेयर करें।' },
    ],
    howToName: 'MandarinCue उपयोग विधि',
    howToSteps: [
      { name: 'परिस्थिति चुनें', text: '8 में से कोई विषय या रैंडम सीन चुनें।' },
      { name: 'वाक्य सुनें और अभ्यास करें', text: 'हान्ज़ी, पिनयिन टोन और सांस्कृतिक नोट देखें।' },
      { name: 'सीन चैलेंज हल करें', text: 'सही उत्तर चुनकर +25 अंक पाएँ।' },
    ],
    faqHeading: 'अक्सर पूछे जाने वाले प्रश्न',
    faqs: [
      { q: 'क्या शुरुआती लोग बिना हान्ज़ी जाने सीख सकते हैं?', a: 'हाँ, हर कार्ड पर सरल हान्ज़ी के साथ टोन-चिह्नित पिनयिन और अर्थ दिया गया है।' },
      { q: 'क्या मेरी प्रगति ब्राउज़र में सेव रहती है?', a: 'हाँ, सभी पाठ, स्ट्रीक और नोट्स localStorage में सुरक्षित रहते हैं।' },
    ],
  },
  ru: {
    guideHeading: 'Как быстрее выучить разговорный китайский по реальным ситуациям',
    guideIntro:
      'Сухие списки слов быстро забываются. Ситуационный подход связывает каждую фразу с конкретной сценой: заказом еды, поездкой в метро, шуткой с друзьями или походом в аптеку.',
    sections: [
      { title: '8 жизненных ситуаций вместо скучной зубрёжки', body: '24 коротких урока охватывают путешествия, еду, общение, покупки, работу, экстренные случаи, быт и поп-культуру.' },
      { title: 'Иероглифы + пиньинь с тонами + аудио zh-CN', body: 'Сочетание упрощённых иероглифов, знаков тонов и озвучки развивает чтение и восприятие на слух одновременно.' },
      { title: 'Сценарные вызовы, YouTube и передача через WhatsApp', body: 'Закрепляйте фразы в мини-тестах, копите очки и делитесь ссылкой #m= или JSON-бэкапом без регистрации.' },
    ],
    howToName: 'Как заниматься в MandarinCue',
    howToSteps: [
      { name: 'Выберите ситуацию', text: 'Откройте одну из 8 тем или нажмите «Случайная сцена».' },
      { name: 'Слушайте и запоминайте', text: 'Изучите 4 фразы с иероглифами, тонами и озвучкой zh-CN.' },
      { name: 'Пройдите сценарный вызов', text: 'Выберите естественный ответ и получите +25 очков.' },
    ],
    faqHeading: 'Частые вопросы',
    faqs: [
      { q: 'Можно ли начать с нуля без знания иероглифов?', a: 'Да, на каждой карточке рядом с иероглифами есть пиньинь с тонами и перевод.' },
      { q: 'Где хранится мой прогресс?', a: 'Локально в localStorage вашего браузера с возможностью экспорта и импорта JSON.' },
    ],
  },
  zh: {
    guideHeading: '为什么按真实生活场景学汉语比死记硬背更高效',
    guideIntro:
      '孤立背单词很容易遗忘，而把每一句话放进具体场景——点街头小吃、坐高铁、和朋友聊天或去药店买药——大脑会自然记住语气与用法。',
    sections: [
      { title: '8 大真实场景，24 节短小精悍的对话课', body: '涵盖旅行机场、美食餐厅、朋友社交、购物砍价、职场会议、就医急救、租房出行与流行文化，学完立刻能开口。' },
      { title: '简体汉字 + 声调拼音 + zh-CN 语音同步训练', body: '汉语声调决定词义，将汉字、带声调拼音与朗读按钮结合，同时强化听感与字形记忆。' },
      { title: '情景快问快答 + YouTube 听力 + WhatsApp 分享', body: '每课最后都有“你会怎么回”情景挑战，支持积分连胜、#m= 链接直达、JSON 备份与干净打印。' },
    ],
    howToName: '如何使用 MandarinCue 练习情景汉语',
    howToSteps: [
      { name: '选择生活情景', text: '从 8 个情景中选择当前主题，或点击“随机趣味场景”。' },
      { name: '听读拼音与汉字', text: '查看 4 张实用句子卡片和文化提示，点击朗读收听发音。' },
      { name: '完成情景挑战', text: '选择最地道的回应，赢取 +25 积分并延续连胜。' },
    ],
    faqHeading: '常见问题解答',
    faqs: [
      { q: '零基础不认识汉字也能学习吗？', a: '可以。每张卡片都同时显示简体汉字、带声调拼音和清晰释义。' },
      { q: '学习进度会丢失吗？', a: '不会，所有已完成课程、掌握句子、积分和笔记均保存在浏览器 localStorage，并支持 JSON 导出备份。' },
    ],
  },
  ja: {
    guideHeading: 'シーン別で実践中国語会話を素早く身につけるコツ',
    guideIntro:
      '単語帳の丸暗記は忘れやすいですが、「屋台で注文する」「友達をカフェに誘う」「薬局で症状を伝える」など具体的な場面と結びつけると会話が自然に定着します。',
    sections: [
      { title: '8つの日常シーン×24レッスンで即戦力フレーズ', body: '旅行・グルメ・友達・買い物・仕事・医療・生活・エンタメを網羅し、必要な場面からすぐ学べます。' },
      { title: '簡体字＋声調ピンイン＋zh-CN音声の同時トレーニング', body: '声調が意味を左右する中国語だからこそ、漢字・声調記号・音声をセットで確認します。' },
      { title: 'シーンクイズとYouTube検索・WhatsApp共有', body: '4択クイズで応答力を鍛え、スコアや連続正解をローカル保存。共有リンク（#m=）やJSON出力も簡単です。' },
    ],
    howToName: 'MandarinCueの使い方',
    howToSteps: [
      { name: 'シーンを選ぶ', text: '8つのテーマまたは「ランダムシーン」から開始します。' },
      { name: 'フレーズを聴く', text: '簡体字・声調ピンイン・解説を見ながら音声を再生します。' },
      { name: 'クイズに挑戦', text: '最も自然な返答を選んで+25点を獲得します。' },
    ],
    faqHeading: 'よくある質問',
    faqs: [
      { q: '漢字が読めない初心者でも使えますか？', a: 'はい。すべてのフレーズに声調付きピンインと訳が表示されているため、初日から声に出して練習できます。' },
      { q: '進捗やメモはどこに保存されますか？', a: 'すべてブラウザのlocalStorageに保存され、JSONファイルとして書き出し・読み込みが可能です。' },
    ],
  },
};
