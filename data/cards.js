// MY VOICE QUEST — Offizielle 33-Karten-Datenbasis (exakte Reihenfolge, Farben & 4 Free-Videos von Silke Breidbach)

window.VOICEQUEST_DATA = {
  brand: {
    name: "MY VOICE QUEST",
    subtitle: "Die Reise zu Deiner authentischen Stimme",
    author: "Silke Breidbach",
    totalCards: 33,
    freeCount: 4,
    demoUnlockCodes: ["VOICEQUEST33", "SILKE", "VOICEQUEST"]
  },

  categories: {
    blau: {
      id: "blau",
      order: 1,
      label: "Blau",
      title: "Körper",
      stationHeading: "Station 1 – Blau",
      keywords: "Ankommen, beweglich werden, Verspannungen lockern!",
      hoverText: "Ziehe eine blaue Karte am Anfang deiner Gesangspraxis. Diese Übung lockert die Muskulatur, die wichtig für Atmung, Körperbewusstsein und Stabilität der Stimme ist. Nimm Dir ein paar Minuten Zeit, um in Deinem Körper anzukommen.",
      short: "Körper lockern & mobilisieren",
      description: "Lockere deine Muskulatur, erlerne Körperspannung und Muskelkontrolle.",
      color: "#A1B5ED",
      colorDeep: "#3d5594",
      backImage: "assets/backs/back-blau.jpg"
    },
    orange: {
      id: "orange",
      order: 2,
      label: "Orange",
      title: "Atem",
      stationHeading: "Station 2 – Orange",
      keywords: "Atemraum weiten, Atemtechnik und -bewusstsein entwickeln",
      hoverText: "Ziehe eine orangefarbene Karte, um deinen Atem bewusst wahrzunehmen und zu vertiefen. Diese Übungen weiten deinen Atemraum und stärken die ruhige, elastische Führung deiner Ausatmung.",
      short: "Atemübungen & Bewusstsein",
      description: "Entwickle Atemwahrnehmung und -bewusstsein.",
      color: "#F2A269",
      colorDeep: "#b55d24",
      backImage: "assets/backs/back-orange.jpg"
    },
    lila: {
      id: "lila",
      order: 3,
      label: "Lila",
      title: "Warm-up",
      stationHeading: "Station 3 – Lila",
      keywords: "Effektive Warm-ups, Klangräume entdecken",
      hoverText: "Mit einer lila Karte wärmst du deine Stimme spielerisch auf, löst Kiefer und Zunge, aktivierst deine Resonanzräume und trainierst klare Konsonanten.",
      short: "Stimme aufwärmen & Resonanz",
      description: "Wärme deine Stimme auf, aktiviere Resonanzräume und Konsonanten.",
      color: "#AE96E4",
      colorDeep: "#5f4299",
      backImage: "assets/backs/back-lila.jpg"
    },
    gruen: {
      id: "gruen",
      order: 4,
      label: "Grün",
      title: "Stimmtechnik",
      stationHeading: "Station 4 – Grün",
      keywords: "Meistere Deine Stimme mit Technikübungen von leicht bis fortgeschritten",
      hoverText: "Die grünen Karten bringen deine Stimme in die volle Entfaltung: Verbinde Kopf- und Bruststimme, erweitere deinen Stimmumfang und entdecke neue Klangfarben.",
      short: "Kopf- & Bruststimme, Stimmfarben",
      description: "Perfektioniere die Verbindung von Kopf- und Bruststimme, erweitere den Stimmumfang, entdecke neue Möglichkeiten und Stimmfarben.",
      color: "#B3E29D",
      colorDeep: "#447832",
      backImage: "assets/backs/back-gruen.jpg"
    }
  },

  introVideos: [
    {
      id: "essentials-guide",
      title: "Starter-Guide: Die Stimme-Essentials (15 Min.)",
      duration: "ca. 15 Min.",
      badge: "Einführung & Essentials",
      description: "Silkes ausführliche Einführung in die Methode: Wie die 4 Farben zusammenwirken, wie du spielerisch ins Singen findest und die wichtigsten Grundlagen für deine tägliche Praxis.",
      chapters: [
        "00:00 – Willkommen bei My Voice Quest",
        "03:00 – Die 4 Farben: Körper, Atem, Warm-up & Stimmtechnik",
        "07:30 – Warum die Reihenfolge so wichtig ist",
        "11:00 – Deine erste gemeinsame Atem- & Klangübung"
      ],
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQAulx-G8zNnRqstW8LPDimRAaoz3JXu-etYcuhUoBJmykw?e=PFt3Wg"
    },
    {
      id: "reihenfolge",
      title: "Reihenfolge der Karten – Warum ist das so wichtig!?",
      duration: "Kurzvideo",
      badge: "Methode",
      description: "Erfahre, warum die Abfolge Blau (Körper) → Orange (Atem) → Lila (Warm-up) → Grün (Stimmtechnik) deine Stimme besonders leicht und mühelos öffnet.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQDUyG1x4haUQJhve-AcBLTOAbmi3jUBOFGkhwfUf8LGGzw?e=dme5sx"
    },
    {
      id: "vorstellung-silke",
      title: "Vorstellung: Silke Breidbach",
      duration: "Kurzvideo",
      badge: "Über Silke",
      description: "Lerne Silke persönlich kennen – Sängerin, Vocal Coach, Atem-Forscherin und Gründerin von My Voice Quest.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQAulx-G8zNnRqstW8LPDimRAaoz3JXu-etYcuhUoBJmykw?e=PFt3Wg"
    }
  ],

  // Exakte 33 Karten nach Silkes Vorgabe:
  // 6 Blau | 6 Orange | 12 Lila | 9 Grün
  // 4 Free Videos (je 1 pro Kategorie): Der Anfang, Lotusblüte, Die Eule, Die Glasorgel
  cards: [
    // ================= BLAU: KÖRPER (6 Karten) =================
    {
      slug: "karussell",
      number: 1,
      title: "Karussell",
      category: "blau",
      free: false,
      duration: "3:54 Min.",
      image: "assets/cards/karussel.jpg",
      shortDesc: "Brustkorb lockern und Wirbelsäule schwingend mobilisieren.",
      instructions: "Stelle Dich hüftbreit hin und lasse Deine Arme locker neben dem Körper hängen. Rotiere nun schwingend Deine Schultern von links nach rechts, so dass die Arme wie ein Kettenkarussell neben Deinem Körper beginnen zu kreisen. Hüfte und Beine gehen leicht mit der Schwungrichtung mit, aber bleibe standhaft mit den Füßen. Schwinge so ganz entspannt ca. 1 Minute lang und spüre, wie sich Deine gesamte Muskulatur lockert. Bravo, jetzt bist Du locker und kannst zur nächsten Station!",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQBy5_h7TtnWQ7YNsoZkFygRAZyG4KyzTNfxfdCpdSAF9WI?e=gVAG9R"
    },
    {
      slug: "fest-verankert",
      number: 2,
      title: "Fest Verankert",
      category: "blau",
      free: false,
      duration: "3:02 Min.",
      image: "assets/backs/back-blau.jpg",
      shortDesc: "Stabiler Stand, tiefe Erdung und weite Flankendehnung.",
      instructions: "Stehe hüftbreit. Verlagere Dein Gewicht auf Deinen rechten Fuß und stelle Dir vor, Dein Bein ist wie ein Lampenpfosten fest im Boden verankert. Spanne das Bein an bis zum Gesäßmuskel. Dein linkes Bein ist dabei locker und der linke Fuß bleibt ganz leicht auf dem Boden. Nun strecke Dich aus der rechten Hüfte heraus nach oben und stell Dir vor, Du willst mit Deiner rechten Hand die Decke erreichen. ATMEN und die Dehnung 20–30 Sekunden genießen, danach locker ausschütteln und zur linken Seite wechseln.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQB9xCYbSP6QRIEV26DVrQRHAXZPKg_reKcxxUUND5LkiC4?e=bul1SM"
    },
    {
      slug: "der-anfang",
      number: 3,
      title: "Der Anfang",
      category: "blau",
      free: true,
      duration: "3:55 Min.",
      image: "assets/cards/der-anfang.jpg",
      shortDesc: "Ankommen, erden, entspannen und den Brustkorb weit öffnen.",
      instructions: "Ankommen, erden, entspannen und Brustkorb öffnen – öffne Deine Arme wie ein Baum seine Äste in den Himmel streckt und stabilisiere Deinen Stand. Spüre deine Wurzeln im Boden und lass den Atem frei fließen.",
      videoUrl: "assets/video/gratis/03_Der_Anfang_720p.mp4",
      sourceVideoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQCwa_ZLNCXUSZTGyB6VWNwSAdVJCoASfvvT0k-1DmELABw?e=VfOy3o"
    },
    {
      slug: "pendel",
      number: 4,
      title: "Pendel",
      category: "blau",
      free: false,
      duration: "2:40 Min.",
      image: "assets/cards/das-pendel.jpg",
      shortDesc: "Balance, Körperspannung und Atemrhythmus miteinander verbinden.",
      instructions: "Stelle Dich hüftbreit hin und spüre deine beiden Füße auf dem Boden, das Gewicht gleichmäßig verteilt. Verlagere Dein Gewicht nach vorne und langsam wieder auf Deine Fersen, bis Du ein Gefühl für die äußere Grenze der Balance bekommst. Verbinde die Bewegung mit Deinem Atemrhythmus: Wie ein langsames Pendel verlagerst Du dein Gewicht mit der Einatmung nach vorne und mit der Ausatmung nach hinten – nach 5–8 Wiederholungen kommst Du zur Mitte und spürst nach.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQCek0Rp7WcCQI0w7LgrZpdAAX2LES4GbCE9ET6iibVv8Zs?e=S3bfAP"
    },
    {
      slug: "do-the-twist",
      number: 5,
      title: "Do the twist",
      category: "blau",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/do-the-twist.jpg",
      shortDesc: "Spielerische Mobilisation von Hüfte, Rumpf und Energiefluss.",
      instructions: "Bring Schwung und Leichtigkeit in deinen Körper! Durch lockeres Twisten löst du feste Spannung in Becken und Rumpf und weckst deine natürliche Bewegungsfreude vor dem Singen.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQCB-q5lneP_TolG-46CErxqAY60ijgteZSFoCv14mYZW9w"
    },
    {
      slug: "halbmond",
      number: 6,
      title: "Halbmond",
      category: "blau",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/halbmond.jpg",
      shortDesc: "Flanken dehnen und Raum für tiefe Rippenatmung schaffen.",
      instructions: "Dehne deine Körperseiten sanft wie einen leuchtenden Halbmond und öffne die Zwischenrippenmuskulatur, damit dein Atem weit und mühelos in die Flanken strömen kann.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQBFoqVUlvNNRo5T7wTuWAL7AbTPG5WC6G5-T4pGdmtQboI"
    },

    // ================= ORANGE: ATEM (6 Karten) =================
    {
      slug: "windmuehle",
      number: 7,
      title: "Windmühle",
      category: "orange",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/windmuehle.jpg",
      shortDesc: "Dynamische Verbindung von Armbewegung und Atemfluss.",
      instructions: "Mit kreisenden Windmühlen-Bewegungen bringst du deinen Brustkorb in Fluss und verknüpfst lebendige Bewegung mit freier, tiefer Atmung.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQD7UWVXEqMcSK1nsv3eEr66AUIbH95J9d1pB44dgtKC4ew?e=aLPyc8"
    },
    {
      slug: "atempause",
      number: 8,
      title: "Atempause",
      category: "orange",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/atempause.jpg",
      shortDesc: "Innehalten, Atemrhythmus wahrnehmen und Ruhe finden.",
      instructions: "Schenke dir eine bewusste Atempause. Spüre den natürlichen Moment der Stille zwischen Ein- und Ausatmung, ohne etwas zu forcieren – hier entsteht die ruhige Kraft deiner Stimme.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQAHrlnGOVCoTqsxQorvPDgrAXbD7ARHFVCPYsUB0FpPtw0?e=BYfb2w"
    },
    {
      slug: "fahrradschlauch",
      number: 9,
      title: "Fahrradschlauch",
      category: "orange",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/fahrradschlauch.jpg",
      shortDesc: "Präzise Ausatemkontrolle und feine Atemstütze spüren.",
      instructions: "Lass die Luft gleichmäßig und kontrolliert ausströmen wie aus einem feinen Ventil – ideal, um die Elastizität deiner Atemmuskulatur kennenzulernen.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQDQ3PYYUXP5TIdv52RuXD0kAXjtX3PZhLF1b-t_DZ5MWSs?e=fR4ruv"
    },
    {
      slug: "blow-wind",
      number: 10,
      title: "Blow Wind",
      category: "orange",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/blow-wind.jpg",
      shortDesc: "Gleichmäßigen, kraftvollen Luftstrom dosieren lernen.",
      instructions: "Entdecke, wie du deinen Atem wie einen sanften oder kräftigen Wind gezielt lenkst und einen stabilen, gleichmäßigen Luftstrom für lange Gesangsphrasen aufbaust.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQCSZDjzpedrTJdm5Dd_8jNJAf9LY_QxDV8orFgXV2mZFu4?e=GRjbr7"
    },
    {
      slug: "lotusbluete",
      number: 11,
      title: "Lotusblüte",
      category: "orange",
      free: true,
      duration: "3:18 Min.",
      image: "assets/cards/lotusbluete.jpg",
      shortDesc: "Weite, weiche Einatmung – sich öffnen wie eine Blüte im Wasser.",
      instructions: "Stell dir vor, dein Körper öffnet sich mit jedem Atemzug wie eine Lotusblüte. Eine wohltuende Übung für weiche, tiefe Atmung und innere Aufrichtung.",
      videoUrl: "assets/video/gratis/11_Die_Lotusbluete_720p.mp4",
      sourceVideoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQAelvg413dxRpxewMxBbP_3AVIFxl0zJS2JmOm2VsNrd7k?e=0SGsS1"
    },
    {
      slug: "feueratem",
      number: 12,
      title: "Feueratem",
      category: "orange",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/feueratem.jpg",
      shortDesc: "Energie, Zwerchfell-Impuls und innere Kraft aktivieren.",
      instructions: "Wecke den Drachen in dir! Kurze, wache Atemimpulse aktivieren dein Zwerchfell, bringen Wärme in den Körper und schenken dir Präsenz und Energie.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQBxsAOSysayQaCdbGm20hQYAXsAp6Cb4CTC3hvj9v_RmtY?e=mW7FvE"
    },

    // ================= LILA: WARM-UP (12 Karten) =================
    {
      slug: "gourmet",
      number: 13,
      title: "Gourmet",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/gourmet.jpg",
      shortDesc: "Genussvolles „Mmmh“ für weichen Stimmsitz und Freude.",
      instructions: "Stell dir dein Lieblingsessen vor und lass ein echtes, genießerisches „Mmmh“ klingen – sofort entspannt sich dein Gaumen und deine Stimme klingt rund und warm.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQAJKzOd5NnDRK10bKGZRCluAR3NTYVZFBZJ3M504X2JLaE?e=eph0q3"
    },
    {
      slug: "die-eule",
      number: 14,
      title: "Die Eule",
      category: "lila",
      free: true,
      duration: "6:16 Min.",
      image: "assets/cards/die-eule.jpg",
      shortDesc: "Leichte, runde Kopfresonanz wecken.",
      instructions: "Mit sanften, runden „Uhu“-Rufen entdeckst du spielerisch die Leichtigkeit deiner Kopfstimme und aktivierst deine oberen Resonanzräume.",
      videoUrl: "assets/video/gratis/14_Die_Eule_720p.mp4",
      sourceVideoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/Ec9YqpeZw1RAoSgEsBCVrP0BXU0CG9PtM0Bc4vLARBQXLw?e=LOyyKE"
    },
    {
      slug: "gespenster",
      number: 15,
      title: "Gespenster",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/gespenster.jpg",
      shortDesc: "Spielerische Glissandi durch deinen gesamten Stimmumfang.",
      instructions: "Heule wie ein freundliches Gespenst sanft hinauf und hinab – so verbindest du hohe und tiefe Töne völlig ohne Druck und mit viel Spaß.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQDquw05jeV6SYbq2T59P1DfATsQJb0CqiYThsDe3WJoGbU?e=nbnjp5"
    },
    {
      slug: "zange",
      number: 16,
      title: "Zange",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/zange.jpg",
      shortDesc: "Gezielte Lockerung und bewusste Kiefer- & Zungenkontrolle.",
      instructions: "Löse festgehaltene Spannung und spüre den Unterschied zwischen Enge und spielerischer Öffnung beim Singen.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQBF4W-KAhovSY6v32YcWpUwAX18xJ7wOlXlXh1erpryHo0?e=mJ9uxZ"
    },
    {
      slug: "brrr-pferdchen",
      number: 17,
      title: "Brrr… Pferdchen",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/brr-pferdchen.jpg",
      shortDesc: "Lippenflattern für lockere Stimmlippen und leichten Übergang.",
      instructions: "Der Klassiker unter den Stimm-Warm-ups: Spielerisches Lippenflattern entlastet den Kehlkopf, lockert die Gesichtsmuskulatur und verbindet Atem und Stimme mühelos.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/Ed2HSXI5YiBBgvUbicf_qIAB1xLDh9SY7AMso-54QbDW7Q?e=EtRKX6"
    },
    {
      slug: "der-general",
      number: 18,
      title: "Der General",
      category: "lila",
      free: false,
      duration: "5:15 Min.",
      image: "assets/cards/der-general.jpg",
      shortDesc: "Klare Artikulation, Präsenz und energischer Stimmeinsatz.",
      instructions: "Übe klare, wache Stimmeinsätze und spüre deine innere Aufrichtung und stimmliche Präsenz – kraftvoll, aber frei im Hals.",
      videoUrl: "assets/video/gratis/18_Der_General_720p.mp4",
      sourceVideoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQAJTHW6W8ChTaYVXU3pRJiBAYj3bR38svD15h5DXSpLt9U?e=N7Vteh"
    },
    {
      slug: "sherlock",
      number: 19,
      title: "Sherlock",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/sherlock.jpg",
      shortDesc: "Neugierig lauschen und feine Resonanz-Details entdecken.",
      instructions: "Werde zum Klang-Detektiv! Erforsche mit feiner Wahrnehmung, wo deine Stimme besonders leicht und mühelos schwingt.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/EbUIe783409KtxCfXyT8BzUBuKxI9CXtTYTmpCp22u3QOA?e=Z3DoKZ"
    },
    {
      slug: "die-kuh-macht",
      number: 20,
      title: "Die Kuh macht…",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/die-kuh-macht.jpg",
      shortDesc: "Kiefer lösen und weiten, warmen Klangraum entdecken.",
      instructions: "Mit genüsslichem Kauen und weichem Summen löst du Kieferspannung und öffnest deinen Mund- und Rachenraum für einen warmen, vollen Klang.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/EZYLlD46Bi1EgJnhU24z5jEBfq9REWAp_M1_R915d5oCqw?e=4zcvrw"
    },
    {
      slug: "die-waschmaschine",
      number: 21,
      title: "Die Waschmaschine",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/waschmaschine.jpg",
      shortDesc: "Zunge und Lippen spielerisch durchwirbeln und lockern.",
      instructions: "Schleudere Verspannungen in Zunge, Wangen und Lippen einfach weg und mache deinen Artikulationsapparat geschmeidig für schnelles, deutliches Singen.",
      videoUrl: "https://1drv.ms/f/c/9f131f65e704c4b2/En9vmH9T2ltCpeVe6GT_UXUBPDzprz2KQDhPeMLp_w1neA?e=emDO0T"
    },
    {
      slug: "die-biene",
      number: 22,
      title: "Die Biene",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/bienenflug.jpg",
      shortDesc: "Sanftes Summen für lebendige Resonanz und freie Schwingung.",
      instructions: "Lass deine Stimme wie eine Biene sanft summend durch deine Resonanzräume fliegen. Spüre das angenehme Kribbeln an Lippen, Nase und Gesicht – das ideale sanfte Aufwärmen!",
      videoUrl: "https://1drv.ms/f/c/9f131f65e704c4b2/EjQLZdZ0IiVFn1nlbqsGsPgB53aoVyyv4Ek6Ysbs8bkwHA?e=5rhHfp"
    },
    {
      slug: "aloha",
      number: 23,
      title: "Aloha",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/gruesse-aus-hawaii.jpg",
      shortDesc: "Weite Vokale (A-lo-haa!) und strahlende Klangöffnung.",
      instructions: "Mit einem sonnigen „A-lo-haa!“ öffnest du deine Vokale, bringst Lächeln in den Klang und lässt deine Stimme frei in die Weite strömen.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/EctT2beDUodPmqFJziGMLMABuAAJt-oc59JdM5-7dcuBDQ?e=n2kFFn"
    },
    {
      slug: "konsonantenattack",
      number: 24,
      title: "Konsonantenattack",
      category: "lila",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/konsonantenattacke.jpg",
      shortDesc: "Präzise, federnde Konsonanten (D, G, T, K, B, P) trainieren.",
      instructions: "Aktiviere deine Zungenspitze und Lippen mit knackigen Konsonanten-Kombinationen – für glasklare Verständlichkeit und rhythmische Energie.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/Em10s-yPUiJCpzacvByf_vUBlyOQ_X6broyRyVvmfFh1Bg"
    },

    // ================= GRÜN: STIMMTECHNIK (9 Karten) =================
    {
      slug: "katzenjammer",
      number: 25,
      title: "Katzenjammer",
      category: "gruen",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/katzenjammer.jpg",
      shortDesc: "Geschmeidiger Registerübergang zwischen Brust- und Kopfstimme.",
      instructions: "Miaue dich sanft und geschmeidig durch deine Stimmlagen – perfekt, um Brüche zwischen Brust- und Kopfstimme spielerisch auszugleichen.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQDrVCfmxdV-Taym5e2iZ5sIAZLVSNOBsuaJOJho9fKCFYg?e=3aPh4l"
    },
    {
      slug: "das-zelt",
      number: 26,
      title: "Das Zelt",
      category: "gruen",
      free: false,
      duration: "5:25 Min.",
      image: "assets/cards/das-zelt.jpg",
      shortDesc: "Inneren Klangraum aufspannen und stabile Höhe finden.",
      instructions: "Spanne innerlich dein Klang-Zelt auf und entdecke, wie sicher und entspannt auch höhere Töne tragen, wenn der Raum weit bleibt.",
      videoUrl: "assets/video/gratis/26_Das_Zelt_720p.mp4",
      sourceVideoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/EWw1aPdT2zVKkHc3z3Vt0zgBRT65LrnsZzbVqS-JljVCDA?e=RcbOHr"
    },
    {
      slug: "diva",
      number: 27,
      title: "Diva",
      category: "gruen",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/diva.jpg",
      shortDesc: "Große Bühne, freier Ausdruck und strahlende Stimmfülle.",
      instructions: "Nimm dir Raum wie eine echte Diva! Spiele mit dramatischem Ausdruck, großem Atem und voller Klangfarbe – entdecke, wie viel Kraft und Schönheit in deiner Stimme steckt.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/EaudSoiBx4BEjCRGJHZNUU0BUbyUUF-nTek_Y0_JbFonPQ?e=dnAzIa"
    },
    {
      slug: "meckerziege",
      number: 28,
      title: "Meckerziege",
      category: "gruen",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/meckerziege.jpg",
      shortDesc: "Twang, Strahlkraft und lebendige Stimmfarben erforschen.",
      instructions: "Trau dich an einen frechen, hellen Klang! Die Meckerziege schenkt deiner Stimme spielerisch mehr Tragfähigkeit und Brillanz ohne Anstrengung.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/Ec_wru10tF1EoJT41VkFojgByy5mBUoIiTAQCL4YGD-Uhw?e=zA81fX"
    },
    {
      slug: "berg-und-tal",
      number: 29,
      title: "Berg und Tal",
      category: "gruen",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/berg-und-tal.jpg",
      shortDesc: "Stimmumfang spielerisch in weiten Wellen erweitern.",
      instructions: "Wandere mit deiner Stimme über sanfte Hügel und hohe Gipfel – für mehr Flexibilität, Leichtigkeit in der Höhe und warme Tiefe.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/ESNwdI4e359FrserJcXntIIB3xhHCscHkN3BmlFY0IgZKg?e=RYmTZK"
    },
    {
      slug: "ich-sah",
      number: 30,
      title: "Ich sah…",
      category: "gruen",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/ich-sehe-was.jpg",
      shortDesc: "Fokus nach vorn lenken und den Klang gezielt projizieren.",
      instructions: "Richte deinen inneren Blick in die Ferne und lass deine Stimme mühelos dorthin strahlen, ohne im Hals zu drücken.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/ESaIKPjnme5GijY-P-tABNoBPwTnh9QDiETKzA0UrvAjPA?e=nuWkt9"
    },
    {
      slug: "die-glasorgel",
      number: 31,
      title: "Die Glasorgel",
      category: "gruen",
      free: true,
      duration: "5:26 Min.",
      image: "assets/cards/glasorgel.jpg",
      shortDesc: "Reine, glockenklare Töne und feine Intonation.",
      instructions: "Lass deine Töne so klar und rein schwingen wie eine Glasorgel – eine zauberhafte Übung für feines Hören und schwebende Klangqualität.",
      videoUrl: "assets/video/gratis/31_Die_Glasorgel_720p.mp4",
      sourceVideoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/EVvA8QDNPaVAumUMilRQak4BNpQl7fy3dvBJ59dfQ_zU7w?e=wOU21r"
    },
    {
      slug: "nimme-namme",
      number: 32,
      title: "Nimme Namme…",
      category: "gruen",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/cards/nimme-namme.jpg",
      shortDesc: "Fließendes Legato und weicher Vokalausgleich.",
      instructions: "Verbinde Konsonanten und Vokale zu einem nahtlosen, samtigen Klangfluss – ideal für ausdrucksstarke Melodien und Balladen.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/EebJs7bvXB5KmbcIwEs863oBDLbILZrNY062SKxsabohzA?e=j4J7Uc"
    },
    {
      slug: "die-graefin",
      number: 33,
      title: "Die Gräfin",
      category: "gruen",
      free: false,
      duration: "ca. 3 Min.",
      image: "assets/backs/back-gruen.jpg",
      shortDesc: "Edle Aufrichtung, eleganter Klang und royale Stimmführung.",
      instructions: "Entdecke die würdevolle, freie Klangfülle deiner Stimme mit aufrechter Haltung, ruhigem Atem und edler Resonanz.",
      videoUrl: "https://1drv.ms/v/c/9f131f65e704c4b2/IQC1XCR8SkrAQ5dH59XR6jc5AasIRMvJhfYDTvhjQiQYmiI?e=nLu9FE"
    }
  ]
};
