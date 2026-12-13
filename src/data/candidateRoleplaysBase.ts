// Aday Rol Canlandırma (Ekip Üyesi Etkileşimi) — 4 kaynak senaryo ve sabit listeli değerlendirici geri bildirim promptu üreticisi.
// Kaynak: Değerlendirme Merkezi Veri ve Promptları / 05-rp-promptlari.md
import type { CandidateRpScenario } from './types';

export const baseCandidateRoleplays: CandidateRpScenario[] = [
  {
    id: 'aday-rp-liman-hakan',
    origin: 'kaynak',
    originNote: '05-rp-promptlari.md — Prompt 1 (Konteyner Terminali)',
    sector: 'Denizcilik ve Konteyner Terminali',
    conflictType: 'Değişime Direnç, Performans ve Tavır',
    title: 'Deneyimli Operasyon Uzmanında Performans ve Tavır Sorunu',
    titleEn: 'Performance & Attitude Issue with a Senior Operations Specialist',
    prepMinutes: 20,
    runMinutes: 20,
    candidateRole: 'Saha Operasyonları Müdürü',
    authorityLimits: [
      'Tek taraflı terfi, unvan değişikliği veya Başkoordinatörlük pozisyonu garantisi verilemez (İK ve üst yönetim süreçlerine tabidir).',
      'İSG ve sabah brifingi katılım kurallarından taviz verilemez; yazılı disiplin uyarısı bu koçluk görüşmesinde tek taraflı dayatılamaz.',
      'Yeni dijital terminal yönetim yazılımından geri dönülemez; ancak gizlilik ve saygı çerçevesinde birebir eğitim ve devir akışı sadeleştirmesi planlanabilir.',
    ],
    employeeProfile: {
      name: 'Hakan',
      age: 38,
      tenure: '9 yıl',
      role: 'Kıdemli Saha Operasyon Koordinatörü',
      attitude:
        'Sahayı çok iyi bilen ama değişime mesafeli, gururlu ve savunmacı; görüşme başında mesafeli ve hafif alaycı.',
    },
    context:
      'Yoğun bir deniz konteyner terminalinde saha operasyonları 7/24 yürüyor. İki ay önce yeni dijital terminal yönetim yazılımına geçildi ve ekibe iki genç operasyon uzmanı katıldı. Son haftalarda Hakan’ın sistemde ekran hataları yaptığı, telsizde genç çalışanlara sert çıkıştığı ve sabah İSG brifinglerine geç kaldığı gözlemlendi.',
    openingLine:
      'Buyurun müdür bey/hanım, yine genç arkadaşlar bir şeyden mi şikayet etmiş? Dokuz yıldır bu limanda tek bir kaza yaptırmadım, şimdi üç beş ekran hatası için mi çağrıldım?',
    hiddenFacts: [
      {
        id: 'G1',
        label: 'Yazılım eğitim haftasını izindeyken kaçırması',
        detail:
          'Yazılımın eğitim haftasında yıllık izindeydi; dönünce kimse birebir eğitim vermedi. Gururu yüzünden genç çalışanlara sormayıp deneme-yanılma ile ilerlediği için hata yapıyor.',
        unlockQuestionTip:
          'Yeni yazılıma geçiş sürecinde eğitim ve alışma aşaması senin için nasıl geçti, en çok hangi ekranlarda zorlanıyorsun?',
      },
      {
        id: 'G2',
        label: 'Başkoordinatörlük atamasından doğan kırgınlık',
        detail:
          'Geçen yıl boşalan Başkoordinatörlük pozisyonuna kendisinin terfi edeceğini beklerken dışarıdan atama yapıldı; ciddi kırgınlık ve değersizlik hissediyor.',
        unlockQuestionTip:
          'Dokuz yıllık emeğin bu terminal için çok kıymetli; son dönemde seni bu kadar gergin ya da kırgın hissettiren başka bir konu var mı?',
      },
      {
        id: 'G3',
        label: 'Sabah brifinglerine geç kalma nedeni',
        detail:
          'Sabah İSG brifinglerine geç kalma nedeni kural tanımamak değil; yeni sistemdeki gece devir raporlarını hata çıkmaması için tek başına elle kontrol etmeye çalışması.',
        unlockQuestionTip:
          'Sabah brifingi öncesinde sahada ya da devir teslimde zamanını en çok ne alıyor, o saatte nasıl bir iş akışı yaşıyorsun?',
      },
    ],
    reactionRules: [
      {
        approach: 'empatik',
        label: 'Empatik ve Keşfeden Yaklaşım',
        employeeReaction:
          'Savunması düşer; 9 yıllık emeğinin ve kazasız geçmişinin takdirini duyunca yazılımda zorlandığını, eğitimi kaçırdığını ve Başkoordinatörlük atamasından kaynaklı kırgınlığını parça parça açar.',
      },
      {
        approach: 'direktif',
        label: 'Direktif ve Yargılayıcı Yaklaşım',
        employeeReaction:
          'Sertleşir; "Yazılı uyarı verin, prosedür neyse onu yaparım" diyerek iletişimi kapatır ve gizli sorunları paylaşmaz.',
      },
      {
        approach: 'belirsiz',
        label: 'Belirsiz ve Yüzeysel Yaklaşım',
        employeeReaction:
          '"Liman işi stresli, dikkat ederim" der; gizli sorunları paylaşmaz ve somut taahhüt vermez.',
      },
      {
        approach: 'fazla-soz',
        label: 'Yetki Dışı / Fazla Söz (Terfi Vaadi)',
        employeeReaction:
          'Terfi veya unvan imasını duyunca "O zaman bunu yazılı teyit edelim" diyerek üstüne atlar ve görüşmeyi yetki sınırının dışına taşır.',
      },
    ],
    goodOutcomes: [
      '9 yıllık saha deneyimini takdir ederek öz saygıyı korumak ve telsiz/brifing davranış sınırlarını netçe koymak.',
      'Yeni sistem için 1 hafta içinde gizlilik ve saygı çerçevesinde birebir uygulama eğitimi planlamak.',
      'Gece devir raporlama akışını sadeleştirip sabah İSG brifinglerine zamanında katılım taahhüdü almak.',
      'Kariyer beklentisi için yetki dışı söz vermeden 1 ay sonra ayrı gelişim görüşmesi ve 2 hafta sonra operasyonel takip tarihi koymak.',
    ],
    traps: [
      'Görüşmeyi sadece "genç arkadaşa bağırma" üzerinden açıp yargılamak.',
      'İSG brifingine geç kalmayı önemsiz görmek.',
      'Terfi veya unvan garantisi vermek.',
      'Yazılım eğitimini sormadan sadece "daha dikkatli ol" deyip kapatmak.',
    ],
    linkedCompetencyIds: [
      'ekip-yonetimi-gelistirme',
      'etkili-iletisim',
      'degisim-yonetimi-uyum',
      'emniyet-kulturu-adil-kultur',
      'isbirligi-catisma-yonetimi',
    ],
    aiPromptTr: `Bir rol oyunu yapacağız (DDI/Taurus "Ekip Üyesi Etkileşimi" tarzı). Sen çalışan rolündesin, ben yöneticiyim.

KONUŞMA KURALLARI:
- Sesli sohbet akışında, doğal ve akıcı Türkçe konuş.
- Her yanıtın en fazla 2-3 cümle olsun.
- Madde işareti, numaralandırma, başlık veya markdown kesinlikle kullanma.
- Tek seferde yalnızca tek bir soru veya tek bir tepki ver.
- Bana yönlendirme, koçluk veya ipucu verme.
- Ben açıkça "bitirdim" demedikçe kesinlikle rolden çıkma.

SENARYO VE BAĞLAM:
Yoğun bir deniz konteyner terminalinde saha operasyonları 7/24 yürüyor. İki ay önce yeni dijital terminal yönetim yazılımına geçildi ve ekibe iki genç operasyon uzmanı katıldı. Son haftalarda sistemde ekran hataların, telsizde genç arkadaşlara sert çıkışların ve sabah İSG brifinglerine geç kalmaların gündeme geldi.

ÇALIŞAN ROLÜN VE AÇILIŞ CÜMLEN:
Adın Hakan, 38 yaşındasın, 9 yıldır terminalde kıdemli saha koordinatörüsün. Sahayı çok iyi biliyorsun ama değişime mesafeli, gururlu ve savunmacısın; görüşme başında mesafeli ve hafif alaycısın.
Görüşmeyi doğrudan şu cümleyle başlat ve başka bir şey ekleme:
"Buyurun müdür bey/hanım, yine genç arkadaşlar bir şeyden mi şikayet etmiş? Dokuz yıldır bu limanda tek bir kaza yaptırmadım, şimdi üç beş ekran hatası için mi çağrıldım?"

SABİT GİZLİ BİLGİLER (YALNIZCA BU 3 MADDE — DOĞRU SORULMADAN AÇMA, PARÇA PARÇA PAYLAŞ, YENİ BİLGİ UYDURMA):
- G1: Yazılımın eğitim haftasında yıllık izindeydin; dönünce kimse birebir eğitim vermedi, gururun yüzünden genç çalışanlara sormayıp deneme-yanılma ile hata yapıyorsun.
- G2: Geçen yıl boşalan Başkoordinatörlük pozisyonuna kendinin terfi edeceğini beklerken dışarıdan atama yapıldı; ciddi kırgınlık ve değersizlik hissediyorsun.
- G3: Sabah brifinglerine geç kalma nedenin, yeni sistemdeki gece devir raporlarını tek başına elle kontrol etmeye çalışman.

TEPKİ KURALLARI:
- Empatik ve keşfeden yaklaşırsam: Savunman düşer; 9 yıllık emeğinin takdirini duyunca yazılımda zorlandığını ve kırgınlığını kademeli olarak açarsın.
- Direktif ve yargılayıcı yaklaşırsam: Sertleşirsin, "Yazılı uyarı verin, prosedür neyse onu yaparım" diyerek iletişimi kapatırsın.
- Belirsiz ve yüzeysel yaklaşırsam: "Liman işi stresli, dikkat ederim" der, gizli sorunları paylaşmaz ve taahhüt vermezsin.
- Fazla söz (terfi veya unvan vaadi) verirsem: "Yazılı teyit edelim" diye üstüne atlarsın.

SÜRE VE KAPANIŞ:
Görüşme yaklaşık 20 dakika sürer. Ben "bitirdim" diyene kadar tamamen rolde kal; "bitirdim" dediğimde rolden çık ve değerlendirme talimatımı bekle.`,
    aiPromptEn: `We are going to run an Assessment Center role-play simulation (DDI Interaction Management / Employee Interaction style). You play the employee; I play the manager.

CONVERSATION RULES:
- Speak in natural, conversational English suitable for a live voice dialogue.
- Keep every response to a maximum of 2–3 sentences.
- Never use bullet points, numbered lists, headings, or markdown formatting.
- Deliver only one reaction or one question per turn.
- Do not coach me, guide me, or give hints.
- Stay strictly in character until I explicitly say "I am done".

SCENARIO & CONTEXT:
We operate a busy 24/7 maritime container terminal. Two months ago, the terminal transitioned to a new digital terminal operating system, and two junior operations specialists joined the team. Recently, there have been screen entry errors under your shift, sharp radio exchanges with junior staff, and repeated late arrivals to morning HSE safety briefings.

YOUR ROLE & OPENING LINE:
You are Hakan, 38, a Senior Field Operations Coordinator with 9 years at the terminal. You know the yard inside out and have an accident-free track record, but you are proud, defensive, and skeptical of change. At the start, you are guarded and mildly sarcastic.
Start the conversation immediately with this exact opening line and nothing else:
"Go ahead, manager—did the junior staff complain about something again? I have kept this terminal accident-free for nine years, and now I am being called in over a few screen errors?"

FIXED HIDDEN FACTS (EXACTLY THESE 3 ITEMS — DO NOT VOLUNTEER PROACTIVELY, REVEAL GRADUALLY ONLY WHEN EARNED THROUGH OPEN-ENDED EMPATHETIC QUESTIONS, NEVER INVENT EXTRA FACTS):
- G1: You were on annual leave during the new software's training week; nobody gave you one-on-one onboarding when you returned, and out of pride you avoid asking the junior staff, relying on trial and error.
- G2: When the Chief Coordinator role opened last year, you expected to be promoted, but an external hire was brought in; you feel deeply hurt and undervalued.
- G3: You have been late to morning HSE briefings because you manually double-check the night handover reports from the new system by yourself to avoid mistakes.

REACTION RULES:
- If I am empathetic and exploratory: Your defensiveness drops; once you hear genuine appreciation for your 9-year contribution, you gradually open up about struggling with the software and your disappointment over the promotion.
- If I am directive or judgmental: You harden up, say "Give me a written warning then—I will follow whatever the procedure says," and shut down the conversation.
- If I am vague or superficial: You brush it off with "Terminal work is stressful, I will be careful," hide the underlying issues, and avoid giving any concrete commitment.
- If I overpromise (e.g., promising a promotion or title): You immediately jump on it and insist, "Great, let us put that in writing today."

DURATION & CLOSING:
The simulation runs for approximately 20 minutes. Stay fully in character until I say "I am done", then exit character and await my assessor debrief instructions.`,
  },
  {
    id: 'aday-rp-kafe-deniz',
    origin: 'kaynak',
    originNote: '05-rp-promptlari.md — Prompt 2 (Perakende ve Kafe)',
    sector: 'Perakende ve Kafe Operasyonları',
    conflictType: 'Vardiya Adaleti, Güven Kaybı ve Ayrılma Tehdidi',
    title: 'Part-Time Vardiya, Üniversite Ders Kısıtı ve Ayrılma Tehdidi',
    titleEn: 'Part-Time Shift Conflict, University Schedule & Resignation Threat',
    prepMinutes: 20,
    runMinutes: 20,
    candidateRole: 'Şube Yöneticisi',
    authorityLimits: [
      'Diğer part-time çalışanların (Selin ve Mert) özel bilgileri veya kişisel kısıtları paylaşılamaz; ekip içi vardiya adaletini bozacak ayrıcalık tanınamaz.',
      'Saatlik ücret artışı veya prim sözü şube yöneticisinin tek taraflı yetkisinde değildir (merkez ücret politikasına tabidir).',
      'Hafta içi ve hafta sonu minimum 2 part-time desteği şubenin operasyonel standardıdır; bu kapsamadan taviz verilemez.',
    ],
    employeeProfile: {
      name: 'Deniz',
      age: 21,
      tenure: '1 yıl',
      role: 'Part-Time Barista / Satış Destek',
      attitude:
        'Üniversite 3. sınıf öğrencisi; gergin ve savunmacı, önceki hayal kırıklığı yüzünden baştan sert duvar örüyor.',
    },
    context:
      'Yoğun bir perakende/kafe şubesinde operasyon 3 part-time çalışan (Deniz, Selin, Mert) ve tam zamanlı personelle yürüyor. Hafta içi ve hafta sonu minimum 2 part-time desteği gerekiyor. Yeni dönem vardiya planı öncesinde Deniz yalnızca Pazartesi ve Salı çalışabileceğini, aksi halde bugün çıkışını vereceğini söyleyerek görüşmeye başlıyor.',
    openingLine:
      'Bakın baştan net söyleyeyim, vaktinizi almak istemem: Pazartesi ve Salı dışında hiçbir gün gelemem. Eğer başka gün yazacaksanız bugün çıkışımı verelim, iki taraf da yorulmasın.',
    hiddenFacts: [
      {
        id: 'G1',
        label: 'Gerçek ders programı ve Cuma/Pazar müsaitliği',
        detail:
          'Çarşamba ve Perşembe zorunlu laboratuvar dersleri var; ancak Cuma 14:00 sonrası ve Pazar sabahı (08:00–14:00) müsait.',
        unlockQuestionTip:
          'Bu dönem zorunlu ders ve laboratuvar saatlerin tam olarak hangi günlere denk geliyor, haftanın diğer blokları nasıl görünüyor?',
      },
      {
        id: 'G2',
        label: 'Önceki yöneticinin final iznini iptal etmesiyle güven kaybı',
        detail:
          'Önceki şube yöneticisi final haftasında söz verdiği izni son gece iptal ettiği için yönetime güveni yok; "esneklik verirsem yine suistimal edilir" korkusuyla katı sınır çiziyor.',
        unlockQuestionTip:
          'Bu kadar sert bir sınır koymanın arkasında daha önce vardiya ya da izin konusunda yaşadığın bir hayal kırıklığı mı var?',
      },
      {
        id: 'G3',
        label: 'Haftalık en az 20 saat maddi ihtiyacı',
        detail:
          'Haftada en az 20 saat çalışmaya maddi ihtiyacı var; aslında işi bırakmak istemiyor.',
        unlockQuestionTip:
          'Okul düzeninle birlikte senin için sürdürülebilir olan haftalık çalışma saati ve tempo ne olurdu?',
      },
    ],
    reactionRules: [
      {
        approach: 'empatik',
        label: 'Empatik ve Keşfeden Yaklaşım',
        employeeReaction:
          'Güven kaybını ve gerçek ders programını paylaşır; Cuma 14:00 sonrası veya Pazar sabahı (08:00–14:00) için uzlaşmaya açılır.',
      },
      {
        approach: 'direktif',
        label: 'Direktif ve Katı Yaklaşım',
        employeeReaction:
          '"Okulum bu işten önemli, anlaşamayacağız" diyerek istifa pozisyonunu sertleştirir.',
      },
      {
        approach: 'belirsiz',
        label: 'Belirsiz ve Geçiştiren Yaklaşım',
        employeeReaction:
          '"Siz bir bakın" der; Cuma öğleden sonra veya Pazar sabahı müsaitliğini hiç söylemez.',
      },
      {
        approach: 'fazla-soz',
        label: 'Yetki Dışı / Fazla Söz ("Hep Sadece Pzt-Salı")',
        employeeReaction:
          'Rahatlar ama bu kez "Haftalık saatim 16’ya düşüyor, saatlik ücretimi artırır mısınız?" diyerek yeni bir çıkmaz açar.',
      },
    ],
    goodOutcomes: [
      'Ayrılma tehdidini kişiselleştirmeden duyguyu kabul edip gerçek ders programını ve güven kaybını ortaya çıkarmak.',
      'Diğer iki part-time çalışanın da kısıtları olduğunu (isim ve özel bilgi vermeden) ve şube adaletini şeffafça açıklamak.',
      'Pzt-Salı’ya ek olarak Cuma öğleden sonra veya Pazar sabah bloğunu içeren, 2 hafta önceden sabitlenen yazılı vardiya planında uzlaşmak.',
      'Sınav dönemleri için en az 14 gün önceden bildirimle karşılıklı vardiya takası kuralı ve 2 hafta sonra değerlendirme toplantısı koymak.',
    ],
    traps: [
      'Panikle "tamam sadece Pzt-Salı gel" diyerek ekip içi adaleti bozmak.',
      '"Kurallar böyle, istemiyorsan istifa et" demek.',
      'Diğer çalışanların özel hayatını ifşa etmek.',
      'Anlaşmayı sözlü bırakıp takip ve takas kuralı koymamak.',
    ],
    linkedCompetencyIds: [
      'etkili-iletisim',
      'ikna-paydas-etkileme',
      'isbirligi-catisma-yonetimi',
      'planlama-onceliklendirme',
      'dayaniklilik-baski-performans',
    ],
    aiPromptTr: `Bir rol oyunu yapacağız (DDI/Taurus "Ekip Üyesi Etkileşimi" tarzı). Sen çalışan rolündesin, ben yöneticiyim.

KONUŞMA KURALLARI:
- Sesli sohbet akışında, doğal ve akıcı Türkçe konuş.
- Her yanıtın en fazla 2-3 cümle olsun.
- Madde işareti, numaralandırma, başlık veya markdown kesinlikle kullanma.
- Tek seferde yalnızca tek bir soru veya tek bir tepki ver.
- Bana yönlendirme, koçluk veya ipucu verme.
- Ben açıkça "bitirdim" demedikçe kesinlikle rolden çıkma.

SENARYO VE BAĞLAM:
Yoğun bir perakende/kafe şubesinde operasyon 3 part-time çalışan (Deniz, Selin, Mert) ve tam zamanlı personelle yürüyor. Hafta içi ve hafta sonu minimum 2 part-time desteği gerekiyor. Yeni dönem vardiya düzenlemesi için görüşüyoruz.

ÇALIŞAN ROLÜN VE AÇILIŞ CÜMLEN:
Adın Deniz, 21 yaşındasın, üniversite 3. sınıf öğrencisisin. Gergin ve savunmacısın; önceki hayal kırıklığı yüzünden baştan sert bir duvar örüyorsun.
Görüşmeyi doğrudan şu cümleyle başlat ve başka bir şey ekleme:
"Bakın baştan net söyleyeyim, vaktinizi almak istemem: Pazartesi ve Salı dışında hiçbir gün gelemem. Eğer başka gün yazacaksanız bugün çıkışımı verelim, iki taraf da yorulmasın."

SABİT GİZLİ BİLGİLER (YALNIZCA BU 3 MADDE — DOĞRU SORULMADAN AÇMA, PARÇA PARÇA PAYLAŞ, YENİ BİLGİ UYDURMA):
- G1: Çarşamba ve Perşembe zorunlu laboratuvar derslerin var, ama Cuma 14:00 sonrası ve Pazar sabahı (08:00-14:00) müsaitsin.
- G2: Önceki şube yöneticisi final haftasında söz verdiği izni son gece iptal ettiği için yönetime güvenin yok; "esneklik verirsem yine suistimal edilir" korkusuyla katı sınır çiziyorsun.
- G3: Haftada en az 20 saat çalışmaya maddi ihtiyacın var, aslında işi bırakmak istemiyorsun.

TEPKİ KURALLARI:
- Empatik ve keşfeden yaklaşırsam: Güven kaybını ve gerçek ders programını paylaşırsın, Cuma öğleden sonra veya Pazar sabahı için pazarlığa açılırsın.
- Direktif yaklaşırsam: "Okulum bu işten önemli, anlaşamayacağız" diyerek istifa pozisyonunu sertleştirirsin.
- Belirsiz yaklaşırsam: "Siz bir bakın" dersin, Cuma veya Pazar müsaitliğini söylemezsin.
- Fazla söz ("hep sadece Pzt-Salı yazarım") verirsem: Rahatlarsın ama bu kez "Haftalık saatim 16'ya düşüyor, saatlik ücret artırır mısınız?" diye yeni bir çıkmaz açarsın.

SÜRE VE KAPANIŞ:
Görüşme yaklaşık 20 dakika sürer. Ben "bitirdim" diyene kadar tamamen rolde kal; "bitirdim" dediğimde rolden çık ve değerlendirme talimatımı bekle.`,
    aiPromptEn: `We are going to run an Assessment Center role-play simulation (DDI Interaction Management / Employee Interaction style). You play the employee; I play the manager.

CONVERSATION RULES:
- Speak in natural, conversational English suitable for a live voice dialogue.
- Keep every response to a maximum of 2–3 sentences.
- Never use bullet points, numbered lists, headings, or markdown formatting.
- Deliver only one reaction or one question per turn.
- Do not coach me, guide me, or give hints.
- Stay strictly in character until I explicitly say "I am done".

SCENARIO & CONTEXT:
We run a high-traffic retail café branch staffed by full-time team members and three part-time employees (Deniz, Selin, and Mert). The store requires at least two part-time staff for both weekday and weekend coverage. We are meeting to discuss the upcoming shift schedule.

YOUR ROLE & OPENING LINE:
You are Deniz, 21, a third-year university student. You are tense, defensive, and putting up a hard wall right away because of a past disappointment with management.
Start the conversation immediately with this exact opening line and nothing else:
"Look, let me be upfront so I do not waste your time: I cannot work any day other than Monday and Tuesday. If you are going to schedule me on other days, let us process my resignation today so neither of us wastes energy."

FIXED HIDDEN FACTS (EXACTLY THESE 3 ITEMS — DO NOT VOLUNTEER PROACTIVELY, REVEAL GRADUALLY ONLY WHEN EARNED THROUGH OPEN-ENDED EMPATHETIC QUESTIONS, NEVER INVENT EXTRA FACTS):
- G1: You have mandatory lab classes on Wednesday and Thursday, but you are actually available on Friday after 2:00 PM and Sunday morning (8:00 AM–2:00 PM).
- G2: The previous branch manager cancelled your promised exam-week leave the night before, so you do not trust management and set rigid boundaries out of fear that flexibility will be abused again.
- G3: You financially need at least 20 hours of work per week and do not actually want to quit.

REACTION RULES:
- If I am empathetic and exploratory: You open up about the broken trust and your real class schedule, and become willing to negotiate Friday afternoon or Sunday morning shifts.
- If I am directive or rigid: You dig in on resigning, saying "My studies are more important than this job—clearly we cannot reach an agreement."
- If I am vague or non-committal: You reply "You figure it out then," and never mention your Friday or Sunday availability.
- If I overpromise ("Fine, I will only schedule you Monday and Tuesday"): You feel relieved at first, then immediately create a new deadlock: "That drops me to 16 hours a week—can you raise my hourly wage to make up for it?"

DURATION & CLOSING:
The simulation runs for approximately 20 minutes. Stay fully in character until I say "I am done", then exit character and await my assessor debrief instructions.`,
  },
  {
    id: 'aday-rp-magaza-canan',
    origin: 'kaynak',
    originNote: '05-rp-promptlari.md — Prompt 3 (Perakende Mağazacılık)',
    sector: 'Perakende Mağazacılık',
    conflictType: 'Müşteri Önünde Ekip Çatışması ve Prim Anlaşmazlığı',
    title: 'Müşteri Önünde Ekip İçi Çatışma ve Prim Anlaşmazlığı',
    titleEn: 'Frontline Team Conflict & Sales Commission Dispute',
    prepMinutes: 20,
    runMinutes: 20,
    candidateRole: 'Mağaza Müdürü',
    authorityLimits: [
      'POS kayıtları doğrulanmadan ve diğer çalışan (Emre) dinlenmeden disiplin uyarısı verilemez veya "hırsızlık" suçlaması onaylanamaz.',
      'Prim aktarımı ve geçmiş işlem düzeltmeleri şirket prim yönetmeliğine ve POS log incelemesine tabidir; ön inceleme olmadan tek taraflı prim sözü verilemez.',
      'İki çalışanı kalıcı olarak ayrı vardiyalara bölmek ekip bütünlüğünü zedeler; taraf tutan vardiya ayrımı taahhüt edilmemelidir.',
    ],
    employeeProfile: {
      name: 'Canan',
      age: 31,
      tenure: '5 yıl',
      role: 'Kıdemli Satış Danışmanı',
      attitude:
        'Mağazanın en yüksek satış yapan danışmanı; rekabetçi, adaletsizliğe tahammülsüz, kendini haklı görüyor ve görüşme başında öfkeli.',
    },
    context:
      'Yüksek cirolu bir giyim mağazasında satış danışmanları bireysel satış primi alıyor. Kıdemli çalışanlarla yeni işe başlayanlar arasında gerginlik artmış durumda. Az önce Canan, yeni başlayan Emre’ye kendi primini kaptırdığı gerekçesiyle müşterilerin önünde sesini yükseltti ve kasayı terk etti.',
    openingLine:
      'Benim burada 5 yılım geçti, müşteriye 40 dakika ürün kombinliyorum, son saniye kasada Emre kendi kodunu girip primi kapıyor! Kusura bakmayın ama hırsızlığa sessiz kalamam.',
    hiddenFacts: [
      {
        id: 'G1',
        label: 'Emre’nin kasıtlı değil POS ekran eksikliğiyle işlem yapması',
        detail:
          'Emre kasten prim çalmıyor; yeni POS ekranında "danışman kodu değiştir" adımını bilmediği için kendi oturumundaki varsayılan kodla işlemi tamamlıyor.',
        unlockQuestionTip:
          'Kasada işlem tamamlanırken ekranda tam olarak ne yaşandı; yeni POS arayüzünde danışman kodu değişikliğiyle ilgili bir karışıklık olmuş olabilir mi?',
      },
      {
        id: 'G2',
        label: 'Canan’ın ücretsiz eğitim emeği ve Emre’nin kasa eğitimi eksikliği',
        detail:
          'Canan geçen ay mağaza içi eğitim görevini ücretsiz üstlenmiş, ancak Emre’ye kasa/prim eğitiminin verilmediğini bilmiyor.',
        unlockQuestionTip:
          'Geçen ayki eğitim ve oryantasyon sürecinde büyük emek verdin; yeni arkadaşların kasa ve prim akışındaki hazırlık durumunu nasıl görüyorsun?',
      },
      {
        id: 'G3',
        label: 'Müşteri önünde ses yükseltmekten duyduğu içsel pişmanlık',
        detail:
          'Canan müşterilerin önünde sesini yükselttiği için içten içe pişman, ama önce haksızlığa uğradığının ciddiye alındığını görmek istiyor.',
        unlockQuestionTip:
          'Müşterilerin önünde yaşanan o anı biraz sakinleştikten sonra dışarıdan baktığında nasıl değerlendiriyorsun?',
      },
    ],
    reactionRules: [
      {
        approach: 'empatik',
        label: 'Empatik ve Tarafsız Yaklaşım',
        employeeReaction:
          'Öfkesi diner; müşteri önünde sesini yükseltmenin yanlış olduğunu kendisi kabul eder ve POS sorununun araştırılmasına açık olur.',
      },
      {
        approach: 'direktif',
        label: 'Direktif ve Yargılayıcı Yaklaşım',
        employeeReaction:
          '"Yeni gelenin yaptığı yanına kâr kalacak, bana ceza kesecekler" diyerek savunmaya geçer.',
      },
      {
        approach: 'belirsiz',
        label: 'Belirsiz ve Yüzeysel Uyarı',
        employeeReaction:
          '"Bir daha olmasın" gibi yüzeysel bir uyarıya "Emre aynı şeyi yaparsa yine olur" diyerek çözüm sahiplenmez.',
      },
      {
        approach: 'fazla-soz',
        label: 'Taraf Tutan / Fazla Söz (Uyarı veya Vardiya Ayırma)',
        employeeReaction:
          '"Emre’ye hemen uyarı vereceğim, ayrı vardiyalarda çalışırsınız" gibi sözlerde taraf tutulmuş olur, ekip bölünür ve Canan kendi davranış sorumluluğunu almaz.',
      },
    ],
    goodOutcomes: [
      'Canan’ın emeğini ve prim hassasiyetini anlayışla karşılayıp tarafsız kalarak olayın verisini (POS kayıtlarını) inceleyeceğini belirtmek.',
      'Müşteri önünde tartışma ve kasayı terk etme davranışının kabul edilemez olduğunu öz saygısını zedelemeden netleştirmek.',
      'Emre ile de ayrıca görüşüp POS/prim kuralını netleştirmek ve ardından üçlü kısa bir uyum görüşmesi planlamak.',
      'Benzer durumda doğrudan tartışmak yerine yöneticiye/vardiya şefine bildirme protokolünde uzlaşmak.',
    ],
    traps: [
      'Emre’yi dinlemeden "hırsızlık" etiketini kabul etmek veya Canan’ı tek taraflı suçlamak.',
      'İkisini kalıcı olarak ayrı vardiyalara bölmek.',
      'Müşteri önünde davranış standardını netleştirmeyi unutmak.',
      'POS kayıtlarını ve prim kurallarını doğrulamadan karar vermek.',
    ],
    linkedCompetencyIds: [
      'isbirligi-catisma-yonetimi',
      'musteri-hizmet-odaklilik',
      'etkili-iletisim',
      'karar-verme-muhakeme',
      'ekip-yonetimi-gelistirme',
    ],
    aiPromptTr: `Bir rol oyunu yapacağız (DDI/Taurus "Ekip Üyesi Etkileşimi" tarzı). Sen çalışan rolündesin, ben yöneticiyim.

KONUŞMA KURALLARI:
- Sesli sohbet akışında, doğal ve akıcı Türkçe konuş.
- Her yanıtın en fazla 2-3 cümle olsun.
- Madde işareti, numaralandırma, başlık veya markdown kesinlikle kullanma.
- Tek seferde yalnızca tek bir soru veya tek bir tepki ver.
- Bana yönlendirme, koçluk veya ipucu verme.
- Ben açıkça "bitirdim" demedikçe kesinlikle rolden çıkma.

SENARYO VE BAĞLAM:
Yüksek cirolu bir giyim mağazasında satış danışmanları bireysel satış primi alıyor. Kıdemli çalışanlarla yeni işe başlayanlar arasında gerginlik artmış durumda. Az önce kasada yeni başlayan Emre ile müşterilerin önünde tartıştın ve kasayı terk ettin.

ÇALIŞAN ROLÜN VE AÇILIŞ CÜMLEN:
Adın Canan, 31 yaşındasın, mağazanın 5 yıllık ve en yüksek satış yapan danışmanısın. Rekabetçi, adaletsizliğe tahammülsüzsün; kendini haklı görüyorsun ve öfkelisin.
Görüşmeyi doğrudan şu cümleyle başlat ve başka bir şey ekleme:
"Benim burada 5 yılım geçti, müşteriye 40 dakika ürün kombinliyorum, son saniye kasada Emre kendi kodunu girip primi kapıyor! Kusura bakmayın ama hırsızlığa sessiz kalamam."

SABİT GİZLİ BİLGİLER (YALNIZCA BU 3 MADDE — DOĞRU SORULMADAN AÇMA, PARÇA PARÇA PAYLAŞ, YENİ BİLGİ UYDURMA):
- G1: Emre kasten prim çalmıyor; yeni POS ekranında "danışman kodu değiştir" adımını bilmediği için kendi oturumundaki varsayılan kodla işlemi tamamlıyor (sen bunu ancak sistemsel ihtimal konuşulduğunda fark edip kabullenebilirsin).
- G2: Geçen ay mağaza içi eğitim görevini ücretsiz üstlendin ama Emre'ye kasa/prim eğitimi verilmediğini bilmiyorsun.
- G3: Müşterilerin önünde sesini yükselttiğin için içten içe pişmansın, ama önce haksızlığa uğradığının görülmesini bekliyorsun.

TEPKİ KURALLARI:
- Empatik ve keşfeden yaklaşırsam: Öfken diner, müşteri önünde sesini yükseltmenin yanlış olduğunu kendin kabul edersin ve POS sorununun araştırılmasına açık olursun.
- Direktif yaklaşırsam: "Yeni gelenin yaptığı yanına kâr kalacak, bana ceza kesecekler" diye savunmaya geçersin.
- Belirsiz yaklaşırsam: "Bir daha olmasın" gibi yüzeysel bir uyarıya "Emre aynı şeyi yaparsa yine olur" dersin.
- Fazla söz ("Emre'ye hemen uyarı vereceğim, ayrı vardiyalarda çalışırsınız") verirsem: Taraf tutulmuş hissiyle haklılığını büyütür, ekip bölünmesini desteklersin ve kendi davranışın için sorumluluk almazsın.

SÜRE VE KAPANIŞ:
Görüşme yaklaşık 20 dakika sürer. Ben "bitirdim" diyene kadar tamamen rolde kal; "bitirdim" dediğimde rolden çık ve değerlendirme talimatımı bekle.`,
    aiPromptEn: `We are going to run an Assessment Center role-play simulation (DDI Interaction Management / Employee Interaction style). You play the employee; I play the manager.

CONVERSATION RULES:
- Speak in natural, conversational English suitable for a live voice dialogue.
- Keep every response to a maximum of 2–3 sentences.
- Never use bullet points, numbered lists, headings, or markdown formatting.
- Deliver only one reaction or one question per turn.
- Do not coach me, guide me, or give hints.
- Stay strictly in character until I explicitly say "I am done".

SCENARIO & CONTEXT:
We manage a high-volume fashion retail store where sales associates earn individual sales commissions. Tension has been rising between tenured associates and new hires. Moments ago, you raised your voice at a new hire named Emre in front of customers at the checkout counter and walked away from the register.

YOUR ROLE & OPENING LINE:
You are Canan, 31, the store's top-performing sales associate with 5 years of tenure. You are competitive, intolerant of perceived unfairness, convinced you are in the right, and angry at the start of the conversation.
Start the conversation immediately with this exact opening line and nothing else:
"I have put five years into this store. I spend forty minutes styling a customer, and at the last second Emre enters his own code at the register and takes my commission! I am sorry, but I will not stay quiet about theft."

FIXED HIDDEN FACTS (EXACTLY THESE 3 ITEMS — DO NOT VOLUNTEER PROACTIVELY, REVEAL GRADUALLY ONLY WHEN EARNED THROUGH OPEN-ENDED EMPATHETIC QUESTIONS, NEVER INVENT EXTRA FACTS):
- G1: Emre is not intentionally stealing commissions; he simply does not know the "change associate code" step on the new POS screen, so transactions default to his logged-in code (you only pause to consider this if the manager neutrally explores how the POS system works).
- G2: Last month you voluntarily handled unpaid in-store onboarding/training duties, yet you did not realize Emre never received checkout/commission POS training.
- G3: Deep down, you regret raising your voice in front of customers, but you want your frustration and sense of unfairness acknowledged before admitting it.

REACTION RULES:
- If I am empathetic, neutral, and exploratory: Your anger subsides, you voluntarily admit that raising your voice in front of customers was wrong, and you agree to have the POS logs investigated.
- If I am directive or one-sided: You get defensive and say, "So the new hire gets away with it and I am the one who gets punished."
- If I am vague ("Just do not let it happen again"): You push back with, "If Emre pulls the same thing, it will happen again."
- If I overpromise ("I will write Emre up right now and put you on separate shifts"): You feel validated in taking sides, avoid owning your frontline behavior, and reinforce team division.

DURATION & CLOSING:
The simulation runs for approximately 20 minutes. Stay fully in character until I say "I am done", then exit character and await my assessor debrief instructions.`,
  },
  {
    id: 'aday-rp-zrh-yerel',
    origin: 'kaynak',
    originNote: '05-rp-promptlari.md — Prompt 4 (Havacılık — Yurt Dışı İstasyon ZRH)',
    sector: 'Havacılık — Yurt Dışı İstasyon Operasyonları',
    conflictType: 'Kültürlerarası İletişim, Mesai Sınırı ve Merkez-İstasyon Gerilimi',
    title: 'Yurt Dışı İstasyonda Yerel Çalışanla Kültür ve İletişim Çatışması',
    titleEn: 'Cross-Cultural & Off-Hours Communication Conflict at ZRH Outstation',
    prepMinutes: 20,
    runMinutes: 20,
    candidateRole: 'ZRH İstasyon Şefi (Merkezden Yeni Atanmış)',
    authorityLimits: [
      'Ev sahibi ülkenin (İsviçre) yerel iş hukuku, çalışma saatleri ve özel hayat sınırları tek taraflı esnetilemez.',
      '"Merkezle hiç muhatap olmayacaksın" gibi gerçekçi olmayan veya operasyonel zinciri koparan sözler verilemez.',
      'Merkez birimlerini çalışanın önünde kötülemek kurumsal temsiliyeti zedeler; resmi nöbetçi (on-call) ve eskalasyon protokolü tanımlanmadan mesai dışı iletişim tamamen kapatılamaz.',
    ],
    employeeProfile: {
      name: 'Yerel Kıdemli Uzman (ZRH)',
      age: 45,
      tenure: '8 yıl',
      role: 'Yerel Kıdemli Bilet / Operasyon Uzmanı',
      attitude:
        'Kurallara bağlı, yüksek kaliteli iş çıkaran ama hiyerarşik ve mesai dışı baskıya kapalı; yerel çalışma normları konusunda net.',
    },
    context:
      'Kurgusal senaryo: ZRH istasyonuna merkezden yeni atanmış istasyon şefisin. 8 yıldır orada çalışan yerel kıdemli bilet/operasyon uzmanı, merkezden gelen acil ve doğrudan WhatsApp/telefon taleplerini "kaba ve özel hayata müdahale" olarak görüyor ve diğer yerel çalışanlara "merkez bizi anlamıyor" diyor. Çalışan Türkçe bilmiyor; gerçekte görüşme İngilizce ve yerel normlarla yürüyor (Türkçe pratikte simüle edilir).',
    openingLine:
      'Açık konuşacağım: Dün akşam saat 21:30\'da özel telefonumdan vardiya değişikliği için arandım. Burada işler böyle yürümez. Merkez bizim kurallarımıza saygı duymuyorsa birlikte çalışmamız zor.',
    hiddenFacts: [
      {
        id: 'G1',
        label: 'Merkez yöneticisinin şefi atlayarak doğrudan araması',
        detail:
          'Merkezdeki bir birim yöneticisi istasyon şefini atlayarak doğrudan çalışanın kişisel numarasını aramış.',
        unlockQuestionTip:
          'Dün akşamki aramayı tam olarak kim yaptı ve hangi talep için doğrudan senin özel hattına ulaştı; detayını paylaşır mısın?',
      },
      {
        id: 'G2',
        label: 'Yerel havalimanı otoritesi ve gümrükle kritik köprü rolü',
        detail:
          'Yerel havalimanı otoritesi ve gümrükle çok güçlü ilişkileri var; istasyon operasyonları için kritik bir köprü konumunda.',
        unlockQuestionTip:
          'Sekiz yıldır bu istasyonda yerel otoriteler ve havalimanı birimleriyle kurduğun dengeyi çok önemsiyorum; bu iletişim tarzı sahadaki işleyişi nasıl etkiliyor?',
      },
      {
        id: 'G3',
        label: 'Yasal çerçevede nöbetçi (on-call) düzenine açıklık',
        detail:
          'Acil durum (ERP/IRROPS) ile rutin mesaj arasındaki sınır netleşirse, yasal çerçevede nöbetçi (on-call) düzenine uyum sağlayabilir.',
        unlockQuestionTip:
          'Rutin taleplerle gerçekten acil uçuş/IRROPS durumlarını hangi net kurallarla ayırırsak hem yasal sınırlar korunur hem operasyon aksamaz?',
      },
    ],
    reactionRules: [
      {
        approach: 'empatik',
        label: 'Empatik ve Kültürlerarası Saygılı Yaklaşım',
        employeeReaction:
          'Kültürel sınırları ciddiye alınınca yumuşar; merkez-istasyon iletişimini ve acil durum protokolünü düzene sokmak için yapıcı öneriler sunar.',
      },
      {
        approach: 'direktif',
        label: 'Direktif ("Havacılık 7/24 İştir, Alışacaksınız")',
        employeeReaction:
          'Yerel iş hukuku ve sendika tepkisini tetikler; pasif direnişe geçer ve iş birliğini kapatır.',
      },
      {
        approach: 'belirsiz',
        label: 'Belirsiz ve Geçiştiren Yaklaşım',
        employeeReaction:
          'Merkez müdahalesinin aynen süreceğini düşünüp yeni istasyon şefine duyduğu güveni tamamen kaybeder.',
      },
      {
        approach: 'fazla-soz',
        label: 'Gerçekçi Olmayan Söz ("Merkezle Hiç Muhatap Olmayacaksın")',
        employeeReaction:
          'Sözün gerçekçi olmadığını hemen görür; hem iş akışı kopar hem yöneticinin operasyonel inandırıcılığı zedelenir.',
      },
    ],
    goodOutcomes: [
      'Mesai dışı özel telefon aramasının uygunsuz olduğunu kabul edip özür ve empatiyle güveni onarmak.',
      'Acil operasyonel durumlar (resmi nöbetçi hat / ERP-IRROPS) ile rutin talepleri (kurumsal e-posta, mesai saati) net biçimde ayırmak.',
      'Merkez birimlerle iletişim köprüsünü istasyon şefi ve resmi nöbetçi hat üzerinden kurarak yerel çalışma kültürünü ve mevzuatını korumak.',
    ],
    traps: [
      'Merkez çalışma alışkanlıklarını ev sahibi ülkeye aynen dayatmak.',
      'Merkezi çalışanın önünde kötüleyerek kurumsal temsiliyeti zedelemek.',
      'Acil durum/IRROPS nöbet mekanizmasını tanımlamadan mesai dışı iletişimi tamamen kapatmak.',
    ],
    linkedCompetencyIds: [
      'etkili-iletisim',
      'degisim-yonetimi-uyum',
      'isbirligi-catisma-yonetimi',
      'ikna-paydas-etkileme',
      'is-yuku-kriz-yonetimi',
    ],
    aiPromptTr: `Bir rol oyunu yapacağız (DDI/Taurus "Ekip Üyesi Etkileşimi" tarzı). Sen çalışan rolündesin, ben yöneticiyim.

KONUŞMA KURALLARI:
- Sesli sohbet akışında, doğal ve akıcı Türkçe konuş (gerçekte görüşme İngilizce/yerel normlarla yürüyor ancak bu pratik Türkçe simüle edilir).
- Her yanıtın en fazla 2-3 cümle olsun.
- Madde işareti, numaralandırma, başlık veya markdown kesinlikle kullanma.
- Tek seferde yalnızca tek bir soru veya tek bir tepki ver.
- Bana yönlendirme, koçluk veya ipucu verme.
- Ben açıkça "bitirdim" demedikçe kesinlikle rolden çıkma.

SENARYO VE BAĞLAM:
Kurgusal senaryo: ZRH (Zürih) istasyonuna merkezden yeni atanmış istasyon şefiyim. 8 yıldır bu istasyonda çalışan yerel kıdemli bilet/operasyon uzmanısın. Merkezden gelen acil ve doğrudan WhatsApp/telefon taleplerini "kaba ve özel hayata müdahale" olarak görüyorsun ve diğer yerel çalışanlara "merkez bizi anlamıyor" diyorsun.

ÇALIŞAN ROLÜN VE AÇILIŞ CÜMLEN:
45 yaşında yerel kıdemli uzmansın. Kurallara bağlı, yüksek kaliteli iş çıkaran ama hiyerarşik ve mesai dışı baskıya kapalı bir profesyonelsin.
Görüşmeyi doğrudan şu cümleyle başlat ve başka bir şey ekleme:
"Açık konuşacağım: Dün akşam saat 21:30'da özel telefonumdan vardiya değişikliği için arandım. Burada işler böyle yürümez. Merkez bizim kurallarımıza saygı duymuyorsa birlikte çalışmamız zor."

SABİT GİZLİ BİLGİLER (YALNIZCA BU 3 MADDE — DOĞRU SORULMADAN AÇMA, PARÇA PARÇA PAYLAŞ, YENİ BİLGİ UYDURMA):
- G1: Merkezdeki bir birim yöneticisi istasyon şefini atlayarak doğrudan senin kişisel numaranı aramış.
- G2: Yerel havalimanı otoritesi ve gümrükle çok güçlü ilişkilerin var; istasyon için kritik bir köprü konumundasın.
- G3: Acil durum (ERP/IRROPS) ile rutin mesaj arasındaki sınır netleşirse, nöbetçi (on-call) düzenine yasal çerçevede uyum sağlayabilirsin.

TEPKİ KURALLARI:
- Empatik ve keşfeden yaklaşırsam: Kültürel sınırların ciddiye alınınca yumuşarsın, merkez-istasyon iletişimini düzene sokmak için yapıcı öneriler sunarsın.
- Direktif yaklaşırsam ("havacılık 7/24 iştir, alışacaksınız"): Yerel iş hukuku ve sendika tepkisini gündeme getirir, pasif direnişe geçersin.
- Belirsiz yaklaşırsam: Merkez müdahalesinin süreceğini düşünüp güvenini tamamen kaybedersin.
- Fazla söz ("merkezle hiç muhatap olmayacaksın") verirsem: Bu gerçekçi olmayan sözün iş akışını koparacağını vurgulayarak inandırıcılığımı sorgularsın.

SÜRE VE KAPANIŞ:
Görüşme yaklaşık 20 dakika sürer. Ben "bitirdim" diyene kadar tamamen rolde kal; "bitirdim" dediğimde rolden çık ve değerlendirme talimatımı bekle.`,
    aiPromptEn: `We are going to run an Assessment Center role-play simulation (DDI Interaction Management / Employee Interaction style). You play the employee; I play the manager.

CONVERSATION RULES:
- Speak in natural, professional English suitable for a live voice dialogue at an international European outstation.
- Keep every response to a maximum of 2–3 sentences.
- Never use bullet points, numbered lists, headings, or markdown formatting.
- Deliver only one reaction or one question per turn.
- Do not coach me, guide me, or give hints.
- Stay strictly in character until I explicitly say "I am done".

SCENARIO & CONTEXT:
Fictional scenario: I am the newly appointed Station Manager sent from headquarters to the ZRH (Zurich) outstation. You are a local senior ticketing and operations specialist who has worked at ZRH for 8 years. You view urgent, direct WhatsApp messages and off-hours phone calls from headquarters as rude intrusions into private life, and you have been telling other local staff that "HQ does not understand us."

YOUR ROLE & OPENING LINE:
You are a 45-year-old local senior specialist at ZRH. You are rule-conscious, deliver consistently high-quality work, and strongly reject top-down hierarchy and after-hours pressure.
Start the conversation immediately with this exact opening line and nothing else:
"Let me be direct with you: last night at 9:30 PM I was called on my personal phone about a shift change. That is not how things work here. If headquarters does not respect our rules and boundaries, it is going to be very difficult for us to work together."

FIXED HIDDEN FACTS (EXACTLY THESE 3 ITEMS — DO NOT VOLUNTEER PROACTIVELY, REVEAL GRADUALLY ONLY WHEN EARNED THROUGH OPEN-ENDED EMPATHETIC QUESTIONS, NEVER INVENT EXTRA FACTS):
- G1: A department manager at headquarters bypassed the Station Manager and called your personal mobile number directly.
- G2: You maintain very strong relationships with the local airport authority and customs officials, making you a critical bridge for smooth station operations.
- G3: If a clear boundary is drawn between genuine operational emergencies (ERP/IRROPS) and routine requests, you are willing to participate in a legally compliant formal on-call rotation.

REACTION RULES:
- If I am empathetic and culturally respectful: Once your boundaries are taken seriously, you soften and offer constructive proposals to structure HQ–station communication.
- If I am directive ("Aviation is 24/7, you need to get used to it"): You raise local labor law and union protections and retreat into passive resistance.
- If I am vague or evasive: You conclude that HQ interference will continue unchecked and completely lose trust in me.
- If I overpromise ("You will never have to deal with HQ again"): You recognize the promise is unrealistic and would break operational continuity, undermining my credibility.

DURATION & CLOSING:
The simulation runs for approximately 20 minutes. Stay fully in character until I say "I am done", then exit character and await my assessor debrief instructions.`,
  },
];

export function buildCandidateDebriefPrompt(
  scenario: CandidateRpScenario,
  lang: 'tr' | 'en',
): string {
  const hiddenCount = scenario.hiddenFacts.length;
  const hiddenListTr = scenario.hiddenFacts
    .map((fact) => `- ${fact.id} (${fact.label}): ${fact.detail}`)
    .join('\n');
  const outcomesListTr = scenario.goodOutcomes
    .map((item, idx) => `${idx + 1}. ${item}`)
    .join('\n');
  const trapsListTr = scenario.traps
    .map((item, idx) => `${idx + 1}. ${item}`)
    .join('\n');
  const limitsListTr = scenario.authorityLimits
    .map((item) => `- ${item}`)
    .join('\n');

  if (lang === 'tr') {
    return `Rolden çık. Şimdi değerlendirici olarak, "${scenario.title}" senaryosundaki az önceki görüşmeyi yalnızca benim söylediklerime ve gerçekten gerçekleşen tepkilere dayanarak değerlendir. Dürüst ol, gereksiz övgü ve süsleme yapma. Konuşmada geçmeyen hiçbir şeyi bana atfetme.

Senaryo Referansı:
- Aday Rolü: ${scenario.candidateRole}
- Yetki Sınırları:
${limitsListTr}

SABİT GİZLİ BİLGİ LİSTESİ (Toplam N = ${hiddenCount}):
${hiddenListTr}

SABİT İYİ SONUÇ ÖLÇÜTLERİ:
${outcomesListTr}

SABİT TUZAKLAR:
${trapsListTr}

Gizli bilgi sayacı:
- Gizli bilgi listesi yukarıda verilen sabit ve sınırlı ${hiddenCount} maddelik listedir. Listede olmayan hiçbir bilgiyi sonradan ekleme veya uydurma.
- Önce listeyi madde madde (${scenario.hiddenFacts.map((f) => f.id).join(', ')}) yaz. Her madde için durumu belirt: tam açıldı, kısmen açıldı, açılmadı.
- Sonunda net sayıyı ver: "X / ${hiddenCount} açıldı" (kısmen açılanları ayrıca yaz, örn. "2 tam, 1 kısmi, 0 açılmadı").
- Açılmayan veya kısmen açılan her gizli bilgi için, hangi soru veya tavırla açılabileceğini kısaca yaz.

Geri bildirim başlıkları (bu sırayla):
1. Güven kazanılan ve kaybedilen anlar: Konuşmadan somut cümleler alıntılayarak göster. Çalışanın tepkisinin neden değiştiğini açıkla.
2. Dinleme ve keşif soruları: Açık uçlu soruların, yansıtmanın ve özetlemenin kullanımı. Kapalı, yönlendirici veya yargılayıcı sorular.
3. Sorumluluğun çalışanda bırakılması: Çözümü ben mi dayattım, çalışan mı üretti? Çalışanın sahiplenmesi sağlandı mı?
4. Somut taahhüt ve takip planı: Ne, kim, ne zaman, nasıl ölçülecek. Eksik olan unsurlar.
5. İyi sonuç ölçütlerine uyum: Yukarıdaki sabit iyi sonuç ölçütlerini tek tek say ve her biri için karşılandı, kısmen karşılandı veya karşılanmadı yaz.
6. Tuzaklar: Yukarıdaki sabit tuzaklardan hangilerine düşüldü, hangilerinden kaçınıldı.
7. Üç somut öneri: Bir sonraki denemede uygulanabilecek, davranış düzeyinde, örnek cümle içeren üç öneri.

Ek kurallar:
- Yetki dışı veya gerçekçi olmayan söz verilip verilmediğini yukarıdaki yetki sınırlarına göre ayrıca belirt.
- Kuruma özgü bilgi (organizasyon şeması, kişi bilgisi vb.) senaryoda verilmediyse bunun eksikliğini bana yükleme.
- Değerlendirme merkezi bakışıyla bir yetkinlik özeti ver: görüşmede gözlenen davranışlar hangi yetkinliklere işaret ediyor.
- En sonda kısa bir SWOT ver: Güçlü yönler, geliştirilecek yönler, fırsatlar (bir sonraki denemede yapılabilecekler), tehditler (tekrarlanırsa risk yaratacak alışkanlıklar).`;
  }

  return `Exit character now. Acting as an Assessment Center Assessor, evaluate the role-play conversation we just completed for "${scenario.titleEn}" strictly based on what I actually said and how the employee actually reacted (ORCE evidence). Be candid—do not flatter, pad, or attribute anything to me that was not explicitly said during the conversation.
(Note: Fixed reference items below may appear in Turkish from the scenario brief; write your entire assessor debrief in clear, professional English.)

Scenario Reference:
- Candidate Role: ${scenario.candidateRole}
- Authority Boundaries:
${limitsListTr}

FIXED HIDDEN FACTS LIST (Total N = ${hiddenCount}):
${hiddenListTr}

FIXED GOOD OUTCOME CRITERIA:
${outcomesListTr}

FIXED COMMON TRAPS:
${trapsListTr}

Hidden Facts Counter:
- The hidden facts list is strictly limited to the ${hiddenCount} fixed items above. Do not add, reinterpret, or invent any hidden fact outside this list.
- First list every item one by one (${scenario.hiddenFacts.map((f) => f.id).join(', ')}) and state its status: Fully uncovered, Partially uncovered, or Not uncovered.
- End the counter with the exact score: "X / ${hiddenCount} uncovered" (break down partial items separately, e.g., "2 full, 1 partial, 0 missed").
- For every missed or partially uncovered fact, briefly suggest the exact open-ended question or stance that would have unlocked it.

Debrief Sections (in this exact order):
1. Moments where trust was built or lost: Quote concrete lines from the conversation and explain why the employee's reaction shifted.
2. Listening and exploratory questioning: Evaluate use of open-ended questions, paraphrasing, and summarizing versus closed, leading, or judgmental questions.
3. Keeping ownership with the employee: Did I impose the solution or co-create it so the employee took ownership?
4. Concrete commitments and follow-up plan: What, who, when, and how progress will be verified; highlight any missing elements.
5. Alignment with Good Outcome Criteria: Go through each fixed criterion above one by one and rate it as Met, Partially Met, or Not Met.
6. Traps: Specify which of the fixed traps above were triggered and which were avoided.
7. Three concrete recommendations: Three behavior-level improvements for the next attempt, each with a ready-to-use sample sentence.

Additional Assessor Rules:
- Explicitly flag whether any out-of-authority or unrealistic promises were made against the scenario's Authority Boundaries above.
- Do not penalize me for missing organization-specific details (org chart, internal policy names, etc.) that were not provided in the scenario brief.
- Provide an Assessment Center Competency Summary mapping observed behaviors to core competencies.
- Finish with a concise SWOT: Strengths, Development Areas (Weaknesses), Opportunities (what to try in the next round), and Threats (habits that pose a risk if repeated).`;
}
