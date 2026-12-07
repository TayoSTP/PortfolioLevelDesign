/* ==========================================================
   CONTENU DU SITE – c'est ici que tu modifies textes et projets.
   Chaque texte existe en français (fr) et en anglais (en).
   Les mots entourés de <b>…</b> sont affichés en violet gras (comme dans le CV).
   Les médias (images, vidéos) sont à déposer dans /media puis à référencer ici :
     cover   : image de la vignette (accueil)            ex. "media/castor/cover.jpg"
     preview : vidéo qui se lance au survol (accueil)    ex. "media/castor/preview.mp4"
     logo    : logo du jeu (bandeau)                     ex. "media/castor/logo.png"
     map     : illustration de la map (bandeau)          ex. "media/castor/map.jpg"
   Tant qu'un média vaut null, un emplacement « à compléter » s'affiche.
   ========================================================== */

window.PORTFOLIO = {
  site: {
    name: "RIMET TAO",
    role: { fr: "Junior Level Designer", en: "Junior Level Designer" },
    traits: {
      fr: "Calme - Méticuleux - Pragmatique - Honnête - Ponctuel",
      en: "Calm - Meticulous - Pragmatic - Honest - Punctual"
    },
    introVideo: "media/intro.mp4?v=202612080004", // vidéo d'accueil (optionnelle)
    /* PDF affiché dans la visionneuse des pages projet (document provisoire).
       file  : le PDF d'origine (lien « Ouvrir le PDF »)
       pages : une image par page (affichage rapide, compatible téléphone).
       Un projet peut avoir son propre « pdf: { file, pages } » ; sans « pages », le PDF s'affiche
       dans la visionneuse du navigateur. */
    placeholderPdf: {
      file: "assets/docs/placeholder.pdf",
      pages: ["assets/docs/placeholder/p1.webp", "assets/docs/placeholder/p2.webp", "assets/docs/placeholder/p3.webp", "assets/docs/placeholder/p4.webp"]
    },
    contact: {
      phone: "+33681287945",
      email: "taorimet@gmail.com",
      linkedin: "https://www.linkedin.com/in/tao-rimet-256a21330",
      cvColor: "assets/CV_Rimet_Tao_Couleur.pdf",
      cvPrint: "assets/CV_Rimet_Tao_Imprimable.pdf"
    }
  },

  /* Onglets du bandeau supérieur */
  tabs: [
    { id: "home", route: "#/home", label: { fr: "Accueil", en: "Home" } },
    { id: "professional", route: "#/professional", label: { fr: "Projets Professionnels", en: "Professional Projects" } },
    { id: "personal", route: "#/personal", label: { fr: "Projets Personnels", en: "Personal Projects" } },
    { id: "exercise", route: "#/exercise", label: { fr: "Exercices", en: "Exercises" } },
    { id: "infos", route: "#/infos", label: { fr: "Infos", en: "Infos" } }
  ],

  /* Projets (données issues du CV : durées, équipes, moteurs, missions) */
  projects: [
    {
      id: "castor-ecureuil",
      category: "professional",
      title: "Le Castor et l'Écureuil",
      genre: { fr: "Plateformer narratif", en: "Narrative Platformer" },
      type: { fr: "Level Design", en: "Level Design" },
      duration: { fr: "5 semaines", en: "5 weeks" },
      date: { fr: "Juin", en: "June" }, // année à compléter
      myRole: { fr: "Level Designer", en: "Level Designer" },
      engine: "Unreal Engine",
      engineIcon: "unreal",
      team: 14,
      cover: "media/castor/cover.webp", preview: null, map: null,
      logo: "media/castor/logo.webp",
      video: "media/castor/gameplay.mp4",
      poster: "media/castor/poster.jpg",
      pdf: {
        file: "assets/docs/castor/LDD.pdf",
        pages: Array.from({ length: 28 }, (_, i) => "assets/docs/castor/p" + (i + 1) + ".webp")
      },
      description: {
        fr: "<b>Le Castor & l'Écureuil</b> est un <b>puzzle platformer coopératif</b> dans lequel un <b>castor</b> et un <b>écureuil</b> doivent <b>s'entraider</b> pour traverser une <b>forêt ravagée</b> par l'activité humaine.",
        en: "<b>Le Castor & l'Écureuil</b> is a <b>cooperative puzzle platformer</b> where a <b>beaver</b> and a <b>squirrel</b> must <b>help each other</b> to cross a <b>forest ravaged</b> by human activity."
      },
      team_members: [
        { name: "Mylène Ha-Poidevin", role: "Character Artist", photo: "media/castor/team/mylene.webp", linkedin: "https://www.linkedin.com/in/mylene-ha-poidevin/" },
        { name: "Allan Goniak", role: "Enviro/Props Artist & Texture Artist", photo: "media/castor/team/allan.webp", linkedin: "https://www.linkedin.com/in/allan-goniak-267044307/" },
        { name: "Anaïs Lacoste", role: "VFX Artist", photo: "media/castor/team/anais.webp", linkedin: "https://www.linkedin.com/in/ana%C3%AFs-lacoste-891315225/" },
        { name: "Chloé Stagnitto", role: "Enviro/Props Artist", photo: "media/castor/team/chloe.webp", linkedin: "https://www.linkedin.com/in/chlo%C3%A9-stagnitto-0aa837345/" },
        { name: "Clémentine Guillaume", role: "Concept Artist & Character Artist", photo: "media/castor/team/clementine.webp", linkedin: "https://www.linkedin.com/in/clementine-guillaume-545ab522a/" },
        { name: "Guillaume Soyez-Martin", role: "Creative Director, System Designer & Narrative Designer", photo: "media/castor/team/guillaume.webp", linkedin: "https://www.linkedin.com/in/guillaume-soyez-martin-71a863253/" },
        { name: "Maëlys Monfort", role: "Concept Artist", photo: "media/castor/team/maelys.webp", linkedin: "https://www.linkedin.com/in/ma%C3%ABlysmonfort/" },
        { name: "Manon Lebert", role: "Level Artist", photo: "media/castor/team/manon.webp", linkedin: "https://www.linkedin.com/in/manon-lebert-4a0602385/" },
        { name: "Nicolas Rigaudie", role: "Technical Designer & Programming", photo: "media/castor/team/nicolas.webp", linkedin: "https://www.linkedin.com/in/nicolas-rigaudie-9bba28291/" },
        { name: "Thibault Merle", role: "Producer", photo: "media/castor/team/thibault.webp", linkedin: "https://www.linkedin.com/in/thibault-merle-946187311/" },
        { name: "Thomas Meynaud", role: "Enviro/Props Artist", photo: "media/castor/team/thomas.webp", linkedin: "https://www.linkedin.com/in/thomas-meynaud-b1004730a/" },
        { name: "Yaël Deschemaker", role: "Level Designer & Narrative Designer", photo: "media/castor/team/yael.webp", linkedin: "https://www.linkedin.com/in/ya%C3%ABl-deschemaker/" },
        { name: "Tess Bornard", role: "Enviro/Props Artist", photo: null, linkedin: "https://www.linkedin.com/in/tess-bornard-1251bb3b3/" }
      ],
      media: {
        flow: [
          { src: "media/castor/gallery/storyboard_2.webp", cap: { fr: "Storyboard du niveau, réalisé avec la concept artist", en: "Level storyboard, made with the concept artist" } }
        ],
        layout: [{ src: "media/castor/gallery/layout_ps.webp", cap: { fr: "Réalisation d'un panneau de layout sur Photoshop", en: "Working on a layout panel in Photoshop" } }],
        layoutWide: [
          { src: "media/castor/gallery/layout_panel_12.webp", cap: { fr: "Panneau de layout 1.2 et sa légende", en: "Layout panel 1.2 with its legend" } },
          { src: "media/castor/gallery/layout_panel_13.webp", cap: { fr: "Panneau de layout 1.3 et sa légende", en: "Layout panel 1.3 with its legend" } },
          { src: "media/castor/gallery/layout_panel_14.webp", cap: { fr: "Panneau de layout 1.4 et sa légende", en: "Layout panel 1.4 with its legend" } },
          { src: "media/castor/gallery/layout_panel_15.webp", cap: { fr: "Panneau de layout 1.5 et sa légende", en: "Layout panel 1.5 with its legend" } },
          { src: "media/castor/gallery/layout_panel_20.webp", cap: { fr: "Panneau de layout 2.0 et sa légende", en: "Layout panel 2.0 with its legend" } },
          { src: "media/castor/gallery/layout_panel_26.webp", cap: { fr: "Panneau de layout 2.6 et sa légende", en: "Layout panel 2.6 with its legend" } },
          { src: "media/castor/gallery/layout_panel_27.webp", cap: { fr: "Panneau de layout 2.7 et sa légende", en: "Layout panel 2.7 with its legend" } },
          { src: "media/castor/gallery/layout_panel_28.webp", cap: { fr: "Panneau de layout 2.8 et sa légende", en: "Layout panel 2.8 with its legend" } },
          { src: "media/castor/gallery/layout_panel_29.webp", cap: { fr: "Panneau de layout 2.9 et sa légende", en: "Layout panel 2.9 with its legend" } }
        ],
        layoutStrip: [{ src: "media/castor/gallery/layout_global.webp", cap: { fr: "Layout global du niveau", en: "Global layout of the level" } }],
        layoutLegend: [{ src: "media/castor/gallery/layout_legend.webp", cap: { fr: "Légende du layout global", en: "Global layout legend" } }],
        blockout: [
          { src: "media/castor/gallery/blockout_1.webp", cap: { fr: "Blockout sous Unreal Engine : premiers morceaux", en: "Blockout in Unreal Engine: first pieces" } },
          { src: "media/castor/gallery/blockout_2.webp", cap: { fr: "Blockout sous Unreal Engine : fusion des morceaux", en: "Blockout in Unreal Engine: merging the pieces" } },
          { src: "media/castor/gallery/blockout_3.webp", cap: { fr: "Blockout sous Unreal Engine : sections d'énigmes", en: "Blockout in Unreal Engine: puzzle sections" } },
          { src: "media/castor/gallery/blockout_4.webp", cap: { fr: "Blockout sous Unreal Engine : niveau complet", en: "Blockout in Unreal Engine: complete level" } }
        ],
        blockoutB: [
          { src: "media/castor/gallery/levelart_1.webp", cap: { fr: "Level art construit sur le blockout", en: "Level art built on top of the blockout" } },
          { src: "media/castor/gallery/levelart_2.webp", cap: { fr: "Level art : vue dans l'éditeur", en: "Level art: in-editor view" } }
        ],
        qa: [{ src: "media/castor/gallery/qa_form.webp", cap: { fr: "Extrait du formulaire de retours de playtest", en: "Extract from the playtest feedback form" } }]
      },
      texts: {
        titles: {
          molecular: { fr: "Layout", en: "Layout" },
          blockout: { fr: "Blockout", en: "Blockout" },
          qa: { fr: "Sessions de QA & Playtest", en: "QA & Playtest Sessions" }
        },
        documentation: {
          en: ["For this project, we used <b>Figma</b> for our documentation. It was my first time using this software for documentation specifically. It <b>eased collaboration</b> between <b>Game Art</b> and <b>Game Design</b>: part of the <b>2D assets</b> for the documentation and the game were made directly in Figma, which <b>saved time</b> when importing them."],
          fr: ["Pour ce projet, nous avons utilisé <b>Figma</b> pour notre documentation. C'était la première fois que j'utilisais ce logiciel pour de la documentation. Il a <b>facilité le travail</b> entre le <b>Game Art</b> et le <b>Game Design</b> : une partie des <b>assets 2D</b> de la documentation et du jeu ont été réalisés directement dans Figma, ce qui nous a <b>fait gagner du temps</b> à l'import."]
        },
        flow: {
          en: ["This project had <b>heavy narrative sections</b>. To begin, we worked with the <b>concept artist</b> on a <b>storyboard</b> that helped us build the <b>level flow</b> and its <b>events</b>. We knew what we wanted to happen in the level, and what could be <b>cut</b> if we ran out of time."],
          fr: ["Ce projet comportait d'importantes <b>séquences narratives</b>. Pour commencer, nous avons travaillé avec la <b>concept artist</b> sur un <b>storyboard</b> qui nous a aidés à construire le <b>flow du niveau</b> et ses <b>événements</b>. Nous savions ce que nous voulions voir dans le niveau, et ce qui pouvait être <b>coupé</b> si le temps venait à manquer."]
        },
        molecular: {
          en: ["My fellow level designer and I started by writing a few <b>level design situations</b> we found interesting. At first, they were only small <b>puzzles</b>, which we then linked to the concept artist's storyboard. We spent <b>3 to 4 days working on paper</b> only.",
               "I was in charge of the <b>events</b> and <b>puzzle situations</b>, and we merged our work to create the <b>final layout</b>. Once we had a sketch of it, I made the final version in <b>Photoshop</b>."],
          fr: ["L'autre level designer et moi avons commencé par écrire quelques <b>situations de level design</b> qui nous plaisaient. Au départ, ce n'étaient que de petites <b>énigmes</b>, que nous avons ensuite reliées au storyboard de la concept artist. Nous avons passé <b>3 à 4 jours à travailler uniquement sur papier</b>.",
               "J'étais en charge des <b>événements</b> et des <b>situations d'énigmes</b>, et nous avons rassemblé nos travaux pour créer le <b>layout final</b>. Une fois son croquis terminé, j'en ai réalisé la version finale sur <b>Photoshop</b>."]
        },
        blockout: {
          en: ["I handled the <b>blockout</b> of the game throughout the whole production. To start it earlier and hand pieces to the <b>level artists</b> as quickly as possible, we decided to <b>split the map</b> into a new piece at the end of every work session. Level art could start early, which allowed us to make several changes.",
               "I then <b>merged the map piece by piece</b> over the course of the project. This also let us build <b>events on small maps</b> and blend them into the main level once they worked well."],
          fr: ["J'ai réalisé le <b>blockout</b> du jeu tout au long de la production. Pour le commencer plus tôt et transmettre des morceaux aux <b>level artists</b> le plus vite possible, nous avons décidé de <b>découper la map</b> en un nouveau morceau à la fin de chaque session de travail. Le level art a ainsi pu démarrer tôt, ce qui nous a permis de faire plusieurs modifications.",
               "J'ai ensuite <b>fusionné la map morceau par morceau</b> au fil du projet. Cela nous a aussi permis de créer des <b>événements sur de petites maps</b>, puis de les intégrer au niveau principal une fois qu'ils fonctionnaient bien."]
        },
        qa: {
          en: ["For the first time on a project, we had the opportunity to organize <b>playtest sessions</b>. I contributed to the <b>playtest document</b>, mostly on the <b>level design questions</b> and on its <b>formalization</b>.",
               "We ran <b>two sessions</b>, which really helped us spot the <b>issues in the blockout</b>. We watched every recording to understand where players struggled, and we <b>reworked almost all the puzzle sections</b>: some played out as we expected, others were much messier than we thought."],
          fr: ["Pour la première fois sur un projet, nous avons pu organiser des <b>sessions de playtest</b>. J'ai participé au <b>document de playtest</b>, surtout sur les <b>questions de level design</b> et sur sa <b>formalisation</b>.",
               "Nous en avons mené <b>deux</b>, qui nous ont vraiment aidés à repérer les <b>problèmes du blockout</b>. Nous avons regardé chaque enregistrement pour comprendre où les joueurs bloquaient, et nous avons <b>retravaillé presque toutes les énigmes</b> : certaines se sont déroulées comme prévu, d'autres étaient bien plus confuses que nous le pensions."]
        },
        learned: {
          en: ["This was a very <b>challenging project</b> for me, as it was a game genre I was not very familiar with. I'm very grateful to have had the opportunity to work on a game like this."],
          fr: ["Ce projet a été un vrai <b>défi</b> pour moi, car c'était un genre de jeu que je connaissais peu. Je suis très reconnaissant d'avoir eu l'occasion de travailler sur un jeu comme celui-ci."]
        },
        learnedList: {
          en: ["work with new software such as <b>Figma</b> and <b>Draw.io</b>", "discover the <b>importance of playtests</b>", "have a great time working on a <b>co-op game</b>"],
          fr: ["travailler avec de nouveaux logiciels comme <b>Figma</b> et <b>Draw.io</b>", "découvrir l'<b>importance des playtests</b>", "prendre beaucoup de plaisir à travailler sur un <b>jeu en coopération</b>"]
        }
      },
      context: {
        fr: "Plateformer narratif sous Unreal Engine, équipe de 14 personnes.",
        en: "Narrative platformer on Unreal Engine, team of 14 people."
      },
      roles: [
        { fr: "<b>Intentions</b> et <b>conception</b> du niveau", en: "Level <b>intentions</b> and <b>conception</b>" },
        { fr: "<b>Création</b> et <b>formalisation</b> du <b>Level Design Document</b>", en: "<b>Creation</b> and <b>formalization</b> of the <b>Level Design Document</b>" },
        { fr: "En charge du <b>blocking</b> et de ses <b>modifications</b> après plusieurs sessions de QA", en: "In charge of the <b>blocking</b> and <b>modifications</b> after various QA sessions" },
        { fr: "<b>Conception</b> de <b>cinématiques</b> in game et out game", en: "<b>Conception</b> of <b>cinematics</b> in game and out game" },
        { fr: "Formalisation du <b>Game Design Document</b>", en: "<b>Game Design Document</b> formalisation" },
        { fr: "<b>Gestion de version</b> du projet sur <b>GitHub</b> via le logiciel <b>Fork</b>", en: "<b>Version control</b> of the project on <b>GitHub</b> using the <b>Fork</b> client" }
      ],
      sections: [
        { title: { fr: "Vue d'ensemble", en: "Overview" } },
        { title: { fr: "Approche du Level Design", en: "Level Design Approach" } },
        { title: { fr: "Blocking", en: "Blocking" } },
        { title: { fr: "Sessions de QA", en: "QA Sessions" } },
        { title: { fr: "Ce que j'ai appris", en: "What I learned" } }
      ],
      links: []
    },
    {
      id: "fury-rogue",
      category: "professional",
      wip: true,
      title: "MadMax: Fury Rogue",
      genre: { fr: "Rogue", en: "Rogue" },
      type: { fr: "Level Design", en: "Level Design" },
      duration: { fr: "3 semaines", en: "3 weeks" },
      date: { fr: "Février", en: "February" },
      myRole: { fr: "Level Designer", en: "Level Designer" },
      engine: "Unity",
      engineIcon: "unity",
      team: 15,
      cover: null, preview: null, logo: null, map: null,
      context: {
        fr: "Rogue sous Unity, équipe de 15 personnes.",
        en: "Rogue on Unity, team of 15 people."
      },
      roles: [
        { fr: "<b>Intentions</b> et <b>conception</b> du niveau avec un autre Level Designer", en: "Level <b>intentions</b> and <b>conception</b> with another Level Designer" },
        { fr: "En charge du <b>blocking</b>", en: "In charge of the <b>blocking</b>" },
        { fr: "<b>Création</b> et <b>formalisation</b> du <b>Level Design Document</b>", en: "<b>Creation</b> and <b>formalisation</b> of the <b>Level Design Document</b>" }
      ],
      sections: [
        { title: { fr: "Vue d'ensemble", en: "Overview" } },
        { title: { fr: "Approche du Level Design", en: "Level Design Approach" } },
        { title: { fr: "Blocking", en: "Blocking" } },
        { title: { fr: "Ce que j'ai appris", en: "What I learned" } }
      ],
      links: []
    },
    {
      id: "hellstorm",
      category: "professional",
      wip: true,
      title: "HellStorm",
      genre: { fr: "Arcade Racer", en: "Arcade Racer" },
      type: { fr: "Lead Game Designer – Level Design", en: "Lead Game Designer – Level Design" },
      duration: { fr: "3 semaines", en: "3 weeks" },
      date: { fr: "Novembre", en: "November" },
      myRole: { fr: "Lead Game Designer – Level Designer", en: "Lead Game Designer – Level Designer" },
      engine: "Unreal Engine",
      engineIcon: "unreal",
      team: 14,
      cover: null, preview: null, logo: null, map: null,
      context: {
        fr: "Arcade racer sous Unreal Engine, équipe de 14 personnes.",
        en: "Arcade racer on Unreal Engine, team of 14 people."
      },
      roles: [
        { fr: "<b>Intentions</b> et <b>conception</b> du niveau", en: "Level <b>intentions</b> and <b>conception</b>" },
        { fr: "En charge du <b>blocking</b>", en: "In charge of the <b>blocking</b>" },
        { fr: "<b>Création</b> et <b>formalisation</b> du <b>Level Design Document</b>", en: "<b>Creation</b> and <b>formalisation</b> of the <b>Level Design Document</b>" }
      ],
      sections: [
        { title: { fr: "Vue d'ensemble", en: "Overview" } },
        { title: { fr: "Approche du Level Design", en: "Level Design Approach" } },
        { title: { fr: "Blocking", en: "Blocking" } },
        { title: { fr: "Ce que j'ai appris", en: "What I learned" } }
      ],
      links: []
    },
    {
      id: "cs2-map",
      category: "personal",
      wip: true,
      title: "Counter-Strike 2 Map",
      genre: { fr: "FPS compétitif", en: "Competitive FPS" },
      type: { fr: "Map multijoueur (Deathmatch)", en: "Multiplayer map (Deathmatch)" },
      duration: { fr: "À compléter", en: "To be completed" },
      engine: "Hammer Tools (Valve)",
      engineIcon: "hammer",
      team: 1,
      cover: null, preview: null, logo: null, map: null,
      context: {
        fr: "Map Counter-Strike 2 réalisée seul avec Hammer Tools, l'éditeur de niveaux de Valve.",
        en: "Counter-Strike 2 map made solo with Hammer Tools, Valve's level editor."
      },
      roles: [],
      sections: [
        { title: { fr: "Vue d'ensemble", en: "Overview" } },
        { title: { fr: "Intentions et flow", en: "Intentions and flow" } },
        { title: { fr: "Ce que j'ai appris", en: "What I learned" } }
      ],
      links: []
    },
    {
      id: "cs2-map-wip",
      category: "personal",
      wip: true,        // vignette non cliquable avec le bandeau « WIP »
      title: "Counter-Strike 2 Map",
      genre: { fr: "FPS compétitif", en: "Competitive FPS" },
      type: { fr: "Map multijoueur", en: "Multiplayer map" },
      duration: { fr: "En cours", en: "In progress" },
      engine: "Hammer Tools (Valve)",
      engineIcon: "hammer",
      team: 1,
      cover: null, preview: null, logo: null, map: null,
      context: { fr: "Map Counter-Strike 2 en cours de réalisation.", en: "Counter-Strike 2 map in progress." },
      roles: [], sections: [], links: []
    },
    {
      id: "gamejam-fast-fps",
      category: "personal",
      wip: true,
      title: "Game Jam",
      genre: { fr: "Fast FPS", en: "Fast FPS" },
      type: { fr: "Level Design – Game Jam", en: "Level Design – Game Jam" },
      duration: { fr: "À compléter", en: "To be completed" },
      engine: "Unity",
      engineIcon: "unity",
      team: 11,
      cover: null, preview: null, logo: null, map: null,
      context: { fr: "Fast FPS réalisé en Game Jam sous Unity.", en: "Fast FPS made during a Game Jam on Unity." },
      roles: [],
      sections: [
        { title: { fr: "Vue d'ensemble", en: "Overview" } },
        { title: { fr: "Intentions et flow", en: "Intentions and flow" } },
        { title: { fr: "Ce que j'ai appris", en: "What I learned" } }
      ],
      links: []
    },
    {
      id: "gamejam-beat-em-up",
      category: "personal",
      wip: true,
      title: "Game Jam",
      genre: { fr: "Beat'em Up", en: "Beat'em Up" },
      type: { fr: "Level Design – Game Jam", en: "Level Design – Game Jam" },
      duration: { fr: "À compléter", en: "To be completed" },
      engine: "Unity",
      engineIcon: "unity",
      team: 8,
      cover: null, preview: null, logo: null, map: null,
      context: { fr: "Beat'em Up réalisé en Game Jam sous Unity.", en: "Beat'em Up made during a Game Jam on Unity." },
      roles: [],
      sections: [
        { title: { fr: "Vue d'ensemble", en: "Overview" } },
        { title: { fr: "Intentions et flow", en: "Intentions and flow" } },
        { title: { fr: "Ce que j'ai appris", en: "What I learned" } }
      ],
      links: []
    },
    {
      id: "indiana-jones",
      category: "exercise",
      wip: true,
      title: "Exercice Indiana Jones",
      genre: { fr: "À compléter", en: "To be completed" },
      type: { fr: "Exercice de Level Design", en: "Level Design exercise" },
      duration: { fr: "À compléter", en: "To be completed" },
      engine: "Unreal Engine",
      engineIcon: "unreal",
      team: 4,
      cover: null, preview: null, logo: null, map: null,
      context: { fr: "Exercice de Level Design.", en: "Level Design exercise." },
      roles: [],
      sections: [
        { title: { fr: "Consigne", en: "Brief" } },
        { title: { fr: "Résultat", en: "Result" } }
      ],
      links: []
    },
    {
      id: "exercice-control",
      category: "exercise",
      wip: true,
      title: "Exercice Control",
      genre: { fr: "À compléter", en: "To be completed" },
      type: { fr: "Exercice de Level Design", en: "Level Design exercise" },
      duration: { fr: "À compléter", en: "To be completed" },
      engine: "Unreal Engine",
      engineIcon: "unreal",
      team: 3,
      cover: null, preview: null, logo: null, map: null,
      context: { fr: "Exercice de Level Design.", en: "Level Design exercise." },
      roles: [],
      sections: [
        { title: { fr: "Consigne", en: "Brief" } },
        { title: { fr: "Résultat", en: "Result" } }
      ],
      links: []
    },
    {
      id: "exercice-thief",
      category: "exercise",
      wip: true,
      title: "Exercice Thief",
      genre: { fr: "À compléter", en: "To be completed" },
      type: { fr: "Exercice de Level Design", en: "Level Design exercise" },
      duration: { fr: "À compléter", en: "To be completed" },
      engine: "Unreal Engine",
      engineIcon: "unreal",
      team: 3,
      cover: null, preview: null, logo: null, map: null,
      context: { fr: "Exercice de Level Design.", en: "Level Design exercise." },
      roles: [],
      sections: [
        { title: { fr: "Consigne", en: "Brief" } },
        { title: { fr: "Résultat", en: "Result" } }
      ],
      links: []
    }
  ],

  /* Page Infos (compétences, langues, loisirs : repris du CV) */
  about: {
    text: {
      fr: [
        "Junior Level Designer en formation de concepteur de jeux vidéo / Game Designer à <b>GameSup</b> (Lyon, 2023-2027).",
        "Je m'occupe des <b>intentions</b> de niveau, du <b>layout</b> et du <b>blocking</b>, puis je formalise le tout dans des <b>Level Design Documents</b>. J'organise aussi des sessions de <b>QA</b> pour recueillir des retours et faire évoluer mes niveaux."
      ],
      en: [
        "Junior Level Designer, training as a video game designer / Game Designer at <b>GameSup</b> (Lyon, 2023-2027).",
        "I work on level <b>intentions</b>, <b>layout</b> and <b>blocking</b>, then formalise everything in <b>Level Design Documents</b>. I also organise <b>QA</b> sessions to gather feedback and iterate on my levels."
      ]
    },
    skills: [
      {
        title: { fr: "Level Design", en: "Level Design" },
        items: ["Layout", "Blocking", { fr: "Documentation", en: "Documentation" }, { fr: "Cinématiques", en: "Cinematics" }, { fr: "Modélisation 3D", en: "3D Modeling" }],
        tools: [["affinity", "Affinity"], ["unreal", "Unreal"], ["unity", "Unity"], ["maya", "Maya"]]
      },
      {
        title: { fr: "Game Design", en: "Game Design" },
        items: [{ fr: "Documentation", en: "Documentation" }, "Mockup", "Personas", { fr: "Théories du joueur", en: "Player Theories" }],
        tools: [["photoshop", "Photoshop"], ["figma", "Figma"], ["krita", "Krita"]]
      },
      {
        title: { fr: "QA", en: "QA" },
        items: [{ fr: "Documentation de test", en: "Test documentation" }, { fr: "Organisation de sessions", en: "Session organization" }, { fr: "Recueil de retours", en: "Gathering feedback" }],
        tools: [["office", "Office"]]
      }
    ],
    languages: [
      { fr: "Français – Natif", en: "French – Native" },
      { fr: "Anglais – C1 / Pro", en: "English – C1 / Pro" },
      { fr: "Espagnol – A2", en: "Spanish – A2" }
    ],
    education: {
      fr: "Certification professionnelle concepteur de jeux vidéo / Game Designer – <b>GameSup : 2023-2027</b>",
      en: "Professional certification in video game design / Game Designer – <b>GameSup: 2023-2027</b>"
    },
    hobbies: [
      { icon: "boxing", name: { fr: "Boxe", en: "Boxing" }, level: { fr: "Intermédiaire", en: "Intermediate" }, freq: { fr: "3 fois par semaine", en: "3 times a week" }, years: { fr: "2 ans", en: "2 years" } },
      { icon: "cooking", name: { fr: "Cuisine", en: "Fine cooking" }, level: { fr: "Intermédiaire", en: "Intermediate" }, freq: { fr: "2 fois par semaine", en: "2 times a week" }, years: { fr: "6 ans", en: "6 years" } },
      { icon: "motorcycle", name: { fr: "Moto", en: "Motorcycle" }, level: { fr: "Expert", en: "Expert" }, freq: { fr: "1 fois par semaine", en: "1 time a week" }, years: { fr: "5 ans", en: "5 years" } }
    ]
  },

  /* Textes de l'interface */
  ui: {
    projects: { fr: "Projets", en: "Projects" },
    professional: { fr: "Projets Professionnels", en: "Professional Projects" },
    personal: { fr: "Projets Personnels", en: "Personal Projects" },
    exercise: { fr: "Exercices", en: "Exercises" },
    infos: { fr: "Infos", en: "Infos" },
    aboutMe: { fr: "À propos", en: "About me" },
    skills: { fr: "Compétences", en: "Skills" },
    languages: { fr: "Langues", en: "Languages" },
    education: { fr: "Formation", en: "Education" },
    hobbies: { fr: "Loisirs", en: "Hobbies" },
    contact: { fr: "Contact", en: "Contact" },
    back: { fr: "← Retour", en: "← Back" },
    myRoles: { fr: "Mes missions", en: "My Roles" },
    team: { fr: "Équipe", en: "Team" },
    people: { fr: "personne(s) sur le projet", en: "people on the project" },
    video: { fr: "Vidéo", en: "Video" },
    todo: { fr: "Texte à compléter.", en: "Text to be completed." },
    emptyCategory: { fr: "Aucun projet dans cette catégorie pour le moment.", en: "No project in this category yet." },
    mediaTodo: { fr: "Média à ajouter", en: "Media to be added" },
    introTodo: { fr: "Vidéo d'accueil à ajouter", en: "Intro video to be added" },
    coverTodo: { fr: "Vignette à ajouter", en: "Cover to be added" },
    banner: { genre: { fr: "Genre", en: "Genre" }, logo: { fr: "Logo du jeu", en: "Game logo" }, map: { fr: "Illustration de la map", en: "Map illustration" } },
    cvLabel: { fr: "Télécharger mon CV", en: "Download my CV" },
    cvColor: { fr: "CV - Version Couleur", en: "CV - Color Version" },
    cvPrint: { fr: "CV - Version Imprimable", en: "CV - Printable Version" },
    page: {
      description: { fr: "Description", en: "Description" },
      date: { fr: "Date", en: "Date" },
      myRole: { fr: "Mon rôle", en: "My role" },
      teamOf: { fr: "personnes", en: "people" },
      teamOne: { fr: "personne", en: "person" },
      tbd: { fr: "À compléter", en: "To be completed" },
      videoTodo: { fr: "Vidéo du projet à ajouter", en: "Project video to be added" },
      ldd: { fr: "Level Design Document", en: "Level Design Document" },
      lddSub: { fr: "Consultez le document directement ci-dessous :", en: "You can have a look at the document right here:" },
      openPdf: { fr: "Ouvrir le PDF", en: "Open the PDF" },
      fullscreen: { fr: "Plein écran", en: "Fullscreen" },
      prevPage: { fr: "Page précédente", en: "Previous page" },
      nextPage: { fr: "Page suivante", en: "Next page" },
      page: { fr: "Page", en: "Page" },
      prevProject: { fr: "Projet précédent", en: "Previous project" },
      nextProject: { fr: "Projet suivant", en: "Next project" },
      keyart: { fr: "Key art", en: "Key art" },
      trailer: { fr: "Trailer du projet", en: "Project trailer" },
      genre: { fr: "Genre", en: "Genre" },
      duration: { fr: "Durée", en: "Duration" },
      team: { fr: "Équipe", en: "Team" },
      people: { fr: "pers.", en: "people" },
      engine: { fr: "Moteur", en: "Engine" },
      context: { fr: "Contexte du jeu", en: "Game's context" },
      documentation: { fr: "Documentation", en: "Documentation" },
      moodboard: { fr: "Moodboard du niveau", en: "Moodboard of the level" },
      flow: { fr: "Flow du niveau", en: "Making the flow of the level" },
      flowCap: { fr: "Le flow du niveau", en: "The flow of the level" },
      molecular: { fr: "Moléculaire et layout", en: "Molecular and layouts" },
      molecularCap: { fr: "Moléculaire du niveau", en: "Molecular of the level" },
      layoutCap: { fr: "Layout de la première itération", en: "Layout of the first iteration" },
      blockout: { fr: "Blockout et playtests", en: "Blockout and playtesting" },
      qa: { fr: "Sessions de QA", en: "QA Sessions" },
      qaCap: { fr: "Exemple de réponses au formulaire de test", en: "Example of answers to the playtest form" },
      learned: { fr: "Ce que j'ai appris", en: "What I learned" },
      allowed: { fr: "Ce projet m'a permis de :", en: "This project allowed me to:" },
      myTeam: { fr: "Mon équipe", en: "My Team" },
      thanks: { fr: "Merci à toute l'équipe qui a rendu ce projet possible !", en: "Huge thanks to the amazing team who made this possible!" },
      name: { fr: "Prénom Nom", en: "First Last name" },
      role: { fr: "Rôle", en: "Role" }
    },
    copied: { fr: "Numéro copié !", en: "Number copied!" },
    wipTitle: { fr: "Projet en cours : bientôt disponible", en: "Work in progress: coming soon" },
    linkedin: { fr: "LinkedIn", en: "LinkedIn" },
    menu: { fr: "Menu", en: "Menu" },
    notFound: { fr: "Page introuvable.", en: "Page not found." },
    pageTitle: { fr: "Rimet Tao – Portfolio Level Design", en: "Rimet Tao – Level Design Portfolio" }
  }
};
