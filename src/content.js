import { fr as diagramsFr, en as diagramsEn } from './diagrams.js';

// Public address of the site: used for language links and the sharing image.
export const site = 'https://azizomezine.github.io';
const EMAIL = 'azizomezine6@gmail.com';
export const links = {
  email: `mailto:${EMAIL}`,
  emailText: EMAIL,
  github: 'https://github.com/Azizomezine',
  linkedin: 'https://www.linkedin.com/in/mohamedaziz-omezine/',
  paper: 'https://ieeexplore.ieee.org/document/10974022',
};

const certs = {
  cyber: 'https://learn.nvidia.com/certificates?id=xLKHutL9RCyzpsxHXv2bJA',
  mlops: 'https://www.coursera.org/account/accomplishments/records/NXRIULQ8GR4X',
  devops: 'https://www.coursera.org/account/accomplishments/records/W05YNMYHYLJF',
  nlp: 'https://courses.nvidia.com/certificates/9f0878d5d0e04884b6365cc17dc443ed/',
  efset: 'https://cert.efset.org/8X1d3T',
};
const conformscope = { site: 'https://www.conformscope.com/', code: 'https://github.com/Azizomezine/ConformScope' };
const caroule = 'https://github.com/Azizomezine/ca-roule';
const cognipath = { page: 'https://devpost.com/software/cognipath', video: 'https://www.youtube.com/watch?v=sg0oywtWLUw' };

const stack = {
  security: ['Presidio', 'Faker', 'RBAC', 'Row-level security', 'JWT', 'OWASP Top 10 for LLM'],
  ai: ['Python', 'LangGraph', 'LangChain', 'LlamaIndex', 'Gemini', 'Mistral', 'Claude', 'Azure OpenAI', 'RAGAS', 'Langfuse', 'vLLM', 'PyTorch'],
  backend: ['FastAPI', 'WebSocket', 'Django', 'TypeScript', 'React', 'SQL', 'PostgreSQL', 'SQL Server', 'pgvector', 'Qdrant', 'Pinecone', 'pytest'],
  cloud: ['Docker', 'Kubernetes', 'GitHub Actions', 'GitLab CI', 'Azure', 'GCP', 'AWS SageMaker', 'MLflow'],
};

export const fr = {
  lang: 'fr', path: '/', cv: '/cv-aziz-omezine-fr.pdf', other: { path: '/en/', lang: 'en', label: 'English' },
  title: 'Aziz Omezine, IA et cybersécurité | Alternance 12 mois',
  description: "Ingénieur en IA générative, en Mastère Spécialisé Cybersécurité à CY Tech. Je cherche une alternance de 12 mois en sécurité de l'IA ou cybersécurité, en Île-de-France.",
  skip: 'Aller au contenu',
  nav: [['#projets', 'Projets'], ['#parcours', 'Parcours'], ['#contact', 'Contact']],
  hero: {
    h1: 'Je construis des IA, et les garde-fous qui vont avec.',
    intro: "Je m'appelle Aziz Omezine. Ingénieur en IA générative, je me spécialise en cybersécurité à CY Tech. Je cherche une alternance de 12 mois, dès maintenant.",
    cv: 'Télécharger mon CV (PDF)', mail: "M'écrire",
  },
  scene: {
    caption: "Simulation : chaque demande passe un contrôle avant d'atteindre le système. Les attaques, en rouge, sont rejetées.",
    attack: 'Lancer une attaque', pause: 'Mettre en pause', play: 'Reprendre',
    count: ['attaque rejetée', 'attaques rejetées'],
  },
  facts: [
    ['Contrat', 'Alternance, 12 mois'],
    ['Rythme', '1 semaine école, 1 semaine entreprise'],
    ['Début', 'Disponible immédiatement'],
    ['Domaines', "Sécurité de l'IA, SOC, sécurité IoT"],
    ['Lieu', 'Île-de-France, mobile en France'],
    ['Langues', 'Français courant, usage professionnel quotidien. Anglais courant, écrit et oral. Arabe, langue maternelle.'],
  ],
  projects: {
    id: 'projets', title: 'Projets',
    intro: "Une règle revient dans mes projets : le modèle propose, mais la décision revient à du code vérifiable ou à une personne.",
    model: 'Ce que fait le modèle', control: 'Ce qui décide',
    items: [
      {
        name: 'Mémoire client sécurisée', meta: 'Prototype personnel, décembre 2026',
        text: "L'histoire d'un client est dispersée entre le CRM, des notes scannées et des appels. Cet assistant la réunit dans une mémoire unique et prépare le conseiller avant chaque échange. Les agents d'IA ne lisent que des alias, et c'est toujours une personne qui décide.",
        model: "Six agents extraient, trient, analysent, rédigent et relisent, à partir de textes masqués.",
        control: "Du code masque les noms, filtre les accès et exige une preuve pour chaque point. Le conseiller garde la main.",
        points: [
          'Données centralisées : trois sources suivent le même parcours et arrivent dans une seule base, un dossier par client.',
          "Humain dans la boucle : le briefing montre l'extrait derrière chaque point, le conseiller juge, puis note le résultat. L'IA n'a aucun moyen d'envoyer ou de modifier quoi que ce soit.",
          "Alias réalistes avec Faker : le genre et les liens de parenté sont conservés, donc le texte garde son sens pour l'IA.",
          "Contrôles construits à partir de l'OWASP Top 10 for LLM 2025. Si le détecteur d'injection répond mal, la source est bloquée par défaut.",
          'Droits appliqués par la base elle-même (RLS), jusque dans la recherche vectorielle.',
          "87 tests automatisés. Changer de fournisseur d'IA se fait par une variable d'environnement.",
        ],
        stack: 'Python, FastAPI, LangGraph, Presidio, Faker, RapidOCR, Supabase, PostgreSQL, pgvector, Mistral, Voxtral, React, TypeScript',
        diagram: diagramsFr.memory,
        note: "Code privé, démonstration sur demande. Clients fictifs, CRM et SharePoint simulés. Limite connue : la voix d'un appel est transcrite par Mistral avant le masquage, une transcription interne la remplacerait en production.",
      },
      {
        name: 'Ça Roule', meta: "Hackathon Ahead of Time (Mistral AI et ClickHouse), Paris, décembre 2026, en équipe, finaliste du top 5",
        text: "Le matin, des centaines de stations Vélib' se retrouvent vides. Ça Roule prévoit lesquelles, puis propose des trajets de camion pour les réapprovisionner.",
        model: "Il prévoit les stations à risque et propose des trajets.",
        control: "Un validateur rejette les plans impossibles, puis un répartiteur approuve à la main.",
        points: [
          "53 % des stations signalées se sont vidées dans l'heure, contre 40 % avec la méthode de référence, sur une semaine que le modèle n'avait jamais vue.",
          "Chaque décision de l'agent est tracée dans Langfuse.",
        ],
        stack: 'Python, Timestral, Mistral Large 4, ClickHouse, Streamlit',
        image: ['/ca-roule.webp', 1110, 890, "Tableau de bord Ça Roule : carte de Paris avec les 30 stations Vélib' les plus susceptibles de se vider."],
        links: [['Voir le code de Ça Roule', caroule]],
      },
      {
        name: 'ConformScope', meta: 'Meta Global AI Developer Hackathon, novembre 2026, en solo',
        text: "Un logement est-il accessible en fauteuil roulant ? ConformScope lit un plan, mesure chaque pièce et chaque porte, et vérifie les règles françaises d'accessibilité (PMR).",
        model: 'Il lit les noms de pièces, les portes et l’échelle du plan.',
        control: 'Un calcul géométrique rend le verdict, et un auditeur peut le corriger.',
        points: [
          "Environ 5 minutes pour un appartement qu'un ingénieur avait mis 8 heures à vérifier à la main.",
          'Application en ligne, avec un plan d’exemple à essayer sans rien envoyer.',
        ],
        stack: 'Python, FastAPI, Next.js, three.js, SAM 3.1, Muse Spark',
        image: ['/conformscope.webp', 1400, 1049, "Page d'accueil de ConformScope avec un plan d'appartement en 3D."],
        links: [['Essayer ConformScope', conformscope.site], ['Voir le code de ConformScope', conformscope.code]],
      },
      {
        name: 'CogniPath', meta: "Projet d'équipe, 2023 à 2024, deux premières places en hackathon",
        text: "Une plateforme d'apprentissage pour les élèves ayant des troubles de l'attention ou du spectre autistique : correction de textes manuscrits, histoires générées et aide à la compréhension des émotions.",
        points: [
          '1re place au Google Cloud Gemini Hackathon, plus de 1 300 participants en EMEA.',
          "1re place au hackathon A2SV d'IA générative, 866 équipes de 47 pays.",
        ],
        stack: 'Python, Flask, LangChain, Gemini, OpenCV',
        links: [['Voir CogniPath sur Devpost', cognipath.page], ['Regarder la démo de CogniPath', cognipath.video]],
      },
    ],
  },
  diagrams: diagramsFr,
  background: {
    id: 'parcours', title: 'Parcours', work: 'Expérience', school: 'Formation', skills: 'Compétences', certs: 'Certifications', awards: 'Prix et publication',
    jobs: [
      {
        date: 'Juil. 2025 à oct. 2026', role: 'Ingénieur IA générative', company: 'Cloudiasys', context: 'Plateforme éducative, à distance',
        text: "J'ai construit le moteur d'un tuteur vocal : l'élève parle, le tuteur répond à voix haute, corrige et adapte la suite du cours, en français, en anglais et en arabe.",
        points: [
          "Pipeline temps réel en production, de la voix à la voix : FastAPI, WebSocket et LangGraph.",
          "Le modèle donne son avis, mais du code testé calcule la note. L'évaluation reste prévisible et explicable.",
          "Garde de consommation : au-delà du quota d'un élève, l'appel au modèle est refusé. Coûts suivis par cours, matière et élève.",
          "Agent de support : il trie la question, répond avec ses sources et passe la main à un humain quand il ne sait pas.",
          "Qualité surveillée avec RAGAS et Langfuse, alertes automatiques, et un modèle juge qui note des leçons rejouées sans élève.",
          "Modèles ouverts servis avec vLLM et fine-tuning de Mistral sur GPU H100, puis migration vers Gemini.",
          'Cartographie RGPD des flux de données : voix, textes et traces.',
        ],
        stack: 'Python, FastAPI, WebSocket, LangGraph, Gemini, Google Speech-to-Text, Qdrant, PostgreSQL, vLLM, Langfuse, Prometheus, Docker, GCP, Azure Blob, pytest',
        diagram: diagramsFr.tutor,
      },
      {
        date: 'Avr. à juin 2025', role: 'Ingénieur IA freelance', company: 'Darwin Partners', context: 'Recrutement, client suisse',
        text: "Un outil web qui transforme des CV en PDF, tous différents, en dossiers structurés. Le premier modèle seul se trompait trop souvent sur les documents complexes : j'ai remis l'architecture en question.",
        points: [
          "Deux modèles au lieu d'un : LLaMA 3.1 70B d'abord, Mistral 7B en relais. 40 % d'erreurs d'extraction en moins.",
          "Chaque sortie est validée par du code, et chaque erreur est classée avant d'être reroutée.",
          'Une couche commune à tous les fournisseurs, pour changer de modèle sans toucher au reste.',
          "Un recruteur relit et corrige avant l'export du CV mis en forme. Ses retours ont guidé chaque version.",
        ],
        stack: 'Python, Django, FastAPI, Together AI, LLaMA 3.1, Mistral 7B, Gemini, Docker, Azure',
        diagram: diagramsFr.extract,
      },
      {
        date: 'Juil. 2024 à mars 2025', role: 'Stagiaire ingénieur IA et données', company: 'ODDO BHF', context: "Banque d'investissement européenne",
        text: "Un assistant IA sur des données financières sensibles. La contrainte est venue avant le modèle : aucun nom réel ne devait lui parvenir.",
        points: [
          "Pseudonymisation RGPD avant l'IA : la reconnaissance d'entités repère personnes, sociétés et lieux, Faker les remplace par des alias crédibles et stables.",
          "Accès par rôle (RBAC) à PostgreSQL et SQL Server, avec journal d'audit complet.",
          'Assistant en production : latence de réponse réduite de 75 %, 92 % de précision de transcription.',
          'CRM assisté par IA : 87 % de saisie manuelle en moins, 89 % de satisfaction des utilisateurs.',
          "Déploiement sur Azure avec CI/CD, et architecture présentée à quatre directeurs.",
          "1re place à l'AI Innovation Challenge interne.",
        ],
        stack: 'Python, FastAPI, Django, NestJS, Azure OpenAI, LlamaIndex, Faker, PostgreSQL, SQL Server, Docker, Azure, CI/CD, pytest',
        diagram: diagramsFr.bank,
      },
    ],
    earlier: 'Autres expériences',
    others: [
      ['2024 à 2025', 'Assistant formateur, ateliers NVIDIA', 'MassAI et BigTech', "Deep learning et vision par ordinateur : j'accompagnais les participants pendant les ateliers."],
      ['2022 à 2025', "Membre de l'IEEE Computational Intelligence Society", 'IEEE', ''],
      ['Août à nov. 2023', 'Ingénieur ML et données', 'CogniPath', 'Backend multi-agents avec LangChain, RAG avec Pinecone et suivi des réponses avec TruLens.'],
      ['Juin à août 2023', 'Stagiaire machine learning', 'Axelites', "Fine-tuning de modèles multimodaux (BLIP-2, FLAN-T5 XXL), API REST et déploiement sur GCP et Azure avec CI/CD."],
    ],
    degrees: [
      ['2026 à 2027', 'Mastère Spécialisé Cybersécurité & Smart Systems', 'CY Tech, iXcampus, Saint-Germain-en-Laye', "Titre RNCP Architecte cybersécurité et internet des objets, en apprentissage."],
      ['2020 à 2025', "Diplôme d'ingénieur en informatique, spécialité IA", 'ESPRIT'],
      ['Janv. à sept. 2024', "Programme A2SV, 50 retenus sur plus de 1 000 candidats", 'Africa to Silicon Valley'],
    ],
    skillGroups: [
      ['Sécurité', ['Pseudonymisation RGPD', "Journaux d'audit", ...stack.security]],
      ['IA', stack.ai], ['Backend et données', stack.backend], ['Cloud et DevOps', stack.cloud],
    ],
    certList: [
      ['Building AI-Based Cybersecurity Pipelines', 'NVIDIA, 2024', certs.cyber],
      ['DevOps, DataOps, MLOps', 'Duke University, 2025', certs.devops],
      ['MLOps Platforms: Amazon SageMaker and Azure ML', 'Duke University, 2024', certs.mlops],
      ['Building Transformer-Based NLP Applications', 'NVIDIA, 2023', certs.nlp],
      ["Test d'anglais EF SET, 81/100", 'EF SET, 2024', certs.efset],
    ],
    awardList: [
      ['2026', 'Ahead of Time, Mistral AI et ClickHouse', 'Finaliste, top 5'],
      ['2025', 'Honoris Impact Competition, présentée à la Harvard Business School Africa Business Conference', '1re place'],
      ['2024', 'Google Cloud Gemini Hackathon', '1re place, 7 500 $'],
      ['2024', 'GPT-4 App Creation Hackathon', '1re place, 2 400 $'],
      ['2024', 'ODDO BHF AI Innovation Challenge', '1re place, 1 000 $'],
      ['2023', "Hackathon A2SV d'IA générative", '1re place, 10 000 $'],
    ],
    photo: 'Aziz Omezine à Boston, derrière le panneau de la Harvard Business School.',
    caption: 'À Boston pour la Africa Business Conference, 2025.',
    paper: ['Publication, premier auteur', 'Recommendation Module Based on Web Scraping and LLM Models with the RAG Technique', 'Lire sur IEEE Xplore'],
  },
  contact: {
    title: 'Vous cherchez un alternant en IA et cybersécurité ?',
    text: 'Écrivez-moi, je peux vous montrer le prototype en direct.',
    portrait: "Portrait d'Aziz Omezine",
  },
  resume: {
    headings: { work: 'Expérience', project: 'Projet', school: 'Formation', skills: 'Compétences', awards: 'Distinctions', certs: 'Certifications', languages: 'Langues' },
    aim: "À la recherche d'un contrat d'alternance (12 mois) – Ingénieur / Consultant Cybersécurité & IA",
    start: 'Disponibilité immédiate | Rythme : 1 semaine école / 1 semaine entreprise',
    jobs: [
      { company: 'Cloudiasys', context: 'À distance', role: 'Generative AI Engineer', date: 'Juil. 2025 - Oct. 2026', points: [
        "Tuteur vocal IA en production (français, anglais, arabe) : pipeline temps réel FastAPI, WebSocket et LangGraph, RAG et agents, **note calculée par du code testé** et non par le LLM",
        "**Supervision et robustesse** : évaluation RAGAS et Langfuse, **alertes automatiques**, **garde de consommation** par utilisateur, tests pytest comme **contrôles de non-régression**",
        "Agent de support avec **escalade vers un humain** ; **cartographie RGPD** des flux de données (voix, textes, traces)" ] },
      { company: 'Darwin Partners', context: 'Extraction de données structurées', role: 'Freelance AI Engineer', date: 'Avr. 2025 - Juin 2025', points: [
        "**Fiabilité** : repli multi-LLM (LLaMA 3.1 70B, Mistral 7B), **validation automatique** et classification des erreurs, relecture humaine avant export ; erreurs d'extraction **-40 %**" ] },
      { company: 'ODDO BHF', context: "Banque d'investissement européenne", role: 'AI & Data Engineering Intern', date: 'Juil. 2024 - Mars 2025', points: [
        "**Pseudonymisation conforme RGPD** avant le LLM : entités sensibles détectées par NER, remplacées par des alias stables avec **Faker**",
        "Accès aux bases PostgreSQL et SQL Server avec **RBAC** et **journalisation d'audit** complète pour la **conformité financière**",
        "Assistant IA en production : latence **-75 %**, **92 %** de précision de transcription ; CRM augmenté par l'IA : saisie manuelle **-87 %**",
        "Déploiement Azure avec CI/CD ; architecture RAG présentée à **4 directeurs** de l'entreprise" ] },
      { company: 'COGNIPATH', context: 'Addis-Abeba, Éthiopie', role: 'ML & Data Engineer', date: 'Août 2023 - Nov. 2023', points: [
        "Backend multi-agents (LangChain) et RAG avec Pinecone, **supervision en production** des LLM avec TruLens" ] },
      { company: 'AXELITES', context: '', role: 'ML Engineering Intern', date: 'Juin 2023 - Août 2023', points: [
        "Fine-tuning de modèles multimodaux (BLIP-2, FLAN-T5 XXL), déploiement GCP et Azure avec API REST et CI/CD" ] },
    ],
    project: { name: 'Mémoire client sécurisée, prototype multi-agents (LangGraph, FastAPI, Mistral)', date: 'Déc. 2026', points: [
      "Contrôles **OWASP Top 10 for LLM** : **garde contre l'injection de prompt**, masquage Presidio et Faker, droits appliqués en base (**RLS**), **journal d'audit**",
      "Trois sources centralisées, chaque point du briefing cite sa preuve, **décision laissée au conseiller** ; 87 tests, données fictives" ] },
    school: [
      ['CY Tech (CY Cergy Paris Université), iXcampus', 'Saint-Germain-en-Laye', 'Mastère Spécialisé® Cybersécurité & Smart Systems, RNCP Architecte Cybersécurité et Internet des objets, en apprentissage', '2026 - 2027'],
      ["ESPRIT, École Supérieure Privée d'Ingénierie et de Technologies", '', 'Ingénieur en informatique, spécialité Intelligence Artificielle', '2020 - 2025'],
    ],
    skills: [
      ['Sécurité & conformité', "**RGPD, pseudonymisation (Presidio, Faker), RBAC, RLS, JWT, journalisation d'audit, OWASP LLM**"],
      ['IA générative & LLM', 'RAG, agents, LangGraph, LangChain, LlamaIndex, Azure OpenAI, Gemini, Claude, Mistral, LLaMA, vLLM, RAGAS, Langfuse'],
      ['Développement & données', 'Python, SQL, Bash, TypeScript, FastAPI, Django, NestJS, PostgreSQL, SQL Server, MongoDB, Qdrant, Pinecone, pytest'],
      ['Cloud & DevOps', 'Azure, GCP, AWS SageMaker, Docker, Kubernetes, CI/CD (GitHub Actions, GitLab), MLflow'],
    ],
    awards: [
      ['2024', 'Google Cloud Gemini Hackathon, **1re place** (1 300+ participants EMEA)'],
      ['2024', 'ODDO BHF AI Innovation Challenge, **1re place**'],
      ['2023', 'A2SV Generative AI Hackathon, **1re place** (866 équipes, 47 pays)'],
    ],
    certs: [
      ['2024', '**Building AI-Based Cybersecurity Pipelines**, NVIDIA'],
      ['2024', 'MLOps Platforms: Amazon SageMaker & Azure ML, Duke University'],
      ['2023', 'Building Transformer-Based NLP Applications, NVIDIA'],
    ],
    languages: [['Français', 'Courant, usage professionnel quotidien'], ['Anglais', 'Courant, écrit et oral'], ['Arabe', 'Langue maternelle']],
  },
  legal: ['Mentions légales', "Site personnel non professionnel, publié par Mohamed Aziz Omezine. Hébergeur : GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Ce site n'utilise ni cookie ni outil de mesure d'audience."],
};

export const en = {
  lang: 'en', path: '/en/', cv: '/cv-aziz-omezine-en.pdf', other: { path: '/', lang: 'fr', label: 'Français' },
  title: 'Aziz Omezine, AI and cybersecurity | 12-month apprenticeship',
  description: "Generative AI engineer studying for a Specialized Master's in Cybersecurity at CY Tech. Looking for a 12-month apprenticeship in AI security or cybersecurity in the Paris region.",
  skip: 'Skip to content',
  nav: [['#projects', 'Projects'], ['#background', 'Background'], ['#contact', 'Contact']],
  hero: {
    h1: 'I build AI systems, and the safeguards around them.',
    intro: "I'm Aziz Omezine, a generative AI engineer now specialising in cybersecurity at CY Tech. I'm looking for a 12-month apprenticeship (alternance), starting now.",
    cv: 'Download my CV (PDF)', mail: 'Email me',
  },
  scene: {
    caption: 'Simulation: every request passes a check before it reaches the system. Attacks, in red, are rejected.',
    attack: 'Launch an attack', pause: 'Pause', play: 'Resume',
    count: ['attack rejected', 'attacks rejected'],
  },
  facts: [
    ['Contract', 'Apprenticeship, 12 months'],
    ['Schedule', 'One week at school, one week at work'],
    ['Start', 'Available now'],
    ['Fields', 'AI security, SOC, IoT security'],
    ['Location', 'Paris region, open to all of France'],
    ['Languages', 'French, fluent, daily professional use. English, fluent, written and spoken. Arabic, native.'],
  ],
  projects: {
    id: 'projects', title: 'Projects',
    intro: 'One rule runs through my projects: the model proposes, but verifiable code or a person makes the decision.',
    model: 'What the model does', control: 'What decides',
    items: [
      {
        name: 'Secure client memory', meta: 'Personal prototype, December 2026',
        text: "A client's story is scattered across the CRM, scanned notes and calls. This assistant brings it into a single memory and prepares the adviser before each conversation. The AI agents only ever read aliases, and a person always makes the decision.",
        model: 'Six agents extract, route, analyse, write and review, working from masked text.',
        control: 'Code masks names, filters access and requires evidence for every point. The adviser stays in charge.',
        points: [
          'Centralised data: three sources follow the same path into one database, with one file per client.',
          'Human in the loop: the briefing shows the excerpt behind each point, the adviser judges it, then rates the result. The AI has no way to send or change anything.',
          'Realistic aliases with Faker: gender and family ties are kept, so the text still makes sense to the AI.',
          'Controls built from the OWASP Top 10 for LLM 2025. If the injection detector gives an unreadable answer, the source is blocked by default.',
          'Permissions enforced by the database itself (RLS), down to vector search.',
          '87 automated tests. Switching AI provider takes one environment variable.',
        ],
        stack: 'Python, FastAPI, LangGraph, Presidio, Faker, RapidOCR, Supabase, PostgreSQL, pgvector, Mistral, Voxtral, React, TypeScript',
        diagram: diagramsEn.memory,
        note: 'Private code, demo on request. Fictional clients, simulated CRM and SharePoint. Known limit: call audio is transcribed by Mistral before masking, and in-house transcription would replace it in production.',
      },
      {
        name: 'Ça Roule', meta: 'Ahead of Time hackathon (Mistral AI and ClickHouse), Paris, December 2026, team project, top 5 finalist',
        text: "Every morning, hundreds of Paris's Vélib' bike stations run empty. Ça Roule forecasts which ones, then proposes truck routes to refill them.",
        model: 'It forecasts stations at risk and proposes routes.',
        control: 'A validator rejects impossible plans, then a dispatcher approves by hand.',
        points: [
          '53% of flagged stations ran empty within the hour, against 40% for the baseline, on a week the model had never seen.',
          'Every agent decision is traced in Langfuse.',
        ],
        stack: 'Python, Timestral, Mistral Large 4, ClickHouse, Streamlit',
        image: ['/ca-roule.webp', 1110, 890, "Ça Roule dashboard: a map of Paris with the 30 Vélib' stations most likely to run empty."],
        links: [['View the Ça Roule code', caroule]],
      },
      {
        name: 'ConformScope', meta: 'Meta Global AI Developer Hackathon, November 2026, solo',
        text: 'Can a wheelchair user live in this home? ConformScope reads a floor plan, measures every room and door, and checks them against French accessibility rules (PMR).',
        model: 'It reads room names, doors and the scale of the plan.',
        control: 'A geometric calculation gives the verdict, and an auditor can correct it.',
        points: [
          'About 5 minutes for an apartment that took an engineer 8 hours to check by hand.',
          'Live app, with a sample plan to try without uploading anything.',
        ],
        stack: 'Python, FastAPI, Next.js, three.js, SAM 3.1, Muse Spark',
        image: ['/conformscope.webp', 1400, 1049, 'ConformScope home page with a 3D apartment plan.'],
        links: [['Try ConformScope', conformscope.site], ['View the ConformScope code', conformscope.code]],
      },
      {
        name: 'CogniPath', meta: 'Team project, 2023 to 2024, two first places in hackathons',
        text: 'A learning platform for students with attention or autism spectrum disorders: handwriting correction, generated stories and help understanding emotions.',
        points: [
          '1st place at the Google Cloud Gemini Hackathon, over 1,300 participants across EMEA.',
          '1st place at the A2SV Generative AI Hackathon, 866 teams from 47 countries.',
        ],
        stack: 'Python, Flask, LangChain, Gemini, OpenCV',
        links: [['View CogniPath on Devpost', cognipath.page], ['Watch the CogniPath demo', cognipath.video]],
      },
    ],
  },
  diagrams: diagramsEn,
  background: {
    id: 'background', title: 'Background', work: 'Experience', school: 'Education', skills: 'Skills', certs: 'Certifications', awards: 'Awards and publication',
    jobs: [
      {
        date: 'Jul 2025 to Oct 2026', role: 'Generative AI Engineer', company: 'Cloudiasys', context: 'Education platform, remote',
        text: 'I built the engine of a voice tutor: the student speaks, the tutor answers out loud, corrects and adapts the rest of the lesson, in French, English and Arabic.',
        points: [
          'Real-time pipeline in production, from voice to voice: FastAPI, WebSocket and LangGraph.',
          'The model gives its opinion, but tested code computes the score. Grading stays predictable and explainable.',
          "Usage guard: beyond a student's quota, the model call is refused. Costs tracked per course, subject and student.",
          "Support agent: it sorts the question, answers with its sources and hands over to a human when it doesn't know.",
          'Quality monitored with RAGAS and Langfuse, automatic alerts, and a judge model that scores lessons replayed without a student.',
          'Open models served with vLLM and Mistral fine-tuning on an H100 GPU, then migration to Gemini.',
          'GDPR mapping of data flows: voice, text and traces.',
        ],
        stack: 'Python, FastAPI, WebSocket, LangGraph, Gemini, Google Speech-to-Text, Qdrant, PostgreSQL, vLLM, Langfuse, Prometheus, Docker, GCP, Azure Blob, pytest',
        diagram: diagramsEn.tutor,
      },
      {
        date: 'Apr to Jun 2025', role: 'Freelance AI Engineer', company: 'Darwin Partners', context: 'Recruitment, Swiss client',
        text: 'A web tool that turns PDF CVs, all different, into structured profiles. The first model alone failed too often on complex documents, so I challenged the architecture.',
        points: [
          'Two models instead of one: LLaMA 3.1 70B first, Mistral 7B as backup. 40% fewer extraction errors.',
          'Every output is validated by code, and every error is classified before being rerouted.',
          'One layer shared by all providers, so a model can change without touching the rest.',
          'A recruiter reviews and corrects before the formatted CV is exported. Their feedback guided each version.',
        ],
        stack: 'Python, Django, FastAPI, Together AI, LLaMA 3.1, Mistral 7B, Gemini, Docker, Azure',
        diagram: diagramsEn.extract,
      },
      {
        date: 'Jul 2024 to Mar 2025', role: 'AI and Data Engineering Intern', company: 'ODDO BHF', context: 'European investment bank',
        text: 'An AI assistant on sensitive financial data. The constraint came before the model: no real name was allowed to reach it.',
        points: [
          'GDPR pseudonymisation before the AI: entity recognition finds people, companies and places, Faker replaces them with believable, stable aliases.',
          'Role-based access (RBAC) to PostgreSQL and SQL Server, with full audit logging.',
          'Assistant in production: 75% lower response latency, 92% transcription accuracy.',
          'AI-assisted CRM: 87% less manual data entry, 89% user satisfaction.',
          'Azure deployment with CI/CD, and architecture presented to four directors.',
          '1st place in the internal AI Innovation Challenge.',
        ],
        stack: 'Python, FastAPI, Django, NestJS, Azure OpenAI, LlamaIndex, Faker, PostgreSQL, SQL Server, Docker, Azure, CI/CD, pytest',
        diagram: diagramsEn.bank,
      },
    ],
    earlier: 'Other experience',
    others: [
      ['2024 to 2025', 'Teaching assistant, NVIDIA workshops', 'MassAI and BigTech', 'Deep learning and computer vision: I supported participants during the workshops.'],
      ['2022 to 2025', 'Member, IEEE Computational Intelligence Society', 'IEEE', ''],
      ['Aug to Nov 2023', 'ML and Data Engineer', 'CogniPath', 'Multi-agent backend with LangChain, RAG with Pinecone and answer monitoring with TruLens.'],
      ['Jun to Aug 2023', 'Machine Learning Intern', 'Axelites', 'Fine-tuned multimodal models (BLIP-2, FLAN-T5 XXL), built REST APIs and deployed on GCP and Azure with CI/CD.'],
    ],
    degrees: [
      ['2026 to 2027', "Specialized Master's, Cybersecurity & Smart Systems", 'CY Tech, iXcampus, Saint-Germain-en-Laye', 'Leads to the RNCP qualification in cybersecurity and IoT architecture, as an apprentice.'],
      ['2020 to 2025', 'Computer Science Engineering degree, AI specialisation', 'ESPRIT'],
      ['Jan to Sep 2024', 'A2SV programme, 50 selected from over 1,000 applicants', 'Africa to Silicon Valley'],
    ],
    skillGroups: [
      ['Security', ['GDPR pseudonymisation', 'Audit logging', ...stack.security]],
      ['AI', stack.ai], ['Backend and data', stack.backend], ['Cloud and DevOps', stack.cloud],
    ],
    certList: [
      ['Building AI-Based Cybersecurity Pipelines', 'NVIDIA, 2024', certs.cyber],
      ['DevOps, DataOps, MLOps', 'Duke University, 2025', certs.devops],
      ['MLOps Platforms: Amazon SageMaker and Azure ML', 'Duke University, 2024', certs.mlops],
      ['Building Transformer-Based NLP Applications', 'NVIDIA, 2023', certs.nlp],
      ['EF SET English test, 81/100', 'EF SET, 2024', certs.efset],
    ],
    awardList: [
      ['2026', 'Ahead of Time, Mistral AI and ClickHouse', 'Top 5 finalist'],
      ['2025', 'Honoris Impact Competition, presented at the Harvard Business School Africa Business Conference', '1st place'],
      ['2024', 'Google Cloud Gemini Hackathon', '1st place, $7,500'],
      ['2024', 'GPT-4 App Creation Hackathon', '1st place, $2,400'],
      ['2024', 'ODDO BHF AI Innovation Challenge', '1st place, $1,000'],
      ['2023', 'A2SV Generative AI Hackathon', '1st place, $10,000'],
    ],
    photo: 'Aziz Omezine in Boston, behind the Harvard Business School sign.',
    caption: 'In Boston for the Africa Business Conference, 2025.',
    paper: ['Publication, lead author', 'Recommendation Module Based on Web Scraping and LLM Models with the RAG Technique', 'Read on IEEE Xplore'],
  },
  contact: {
    title: 'Hiring an apprentice in AI and cybersecurity?',
    text: 'Email me, I can show you the prototype live.',
    portrait: 'Portrait of Aziz Omezine',
  },
  resume: {
    headings: { work: 'Experience', project: 'Project', school: 'Education', skills: 'Skills', awards: 'Awards', certs: 'Certifications', languages: 'Languages' },
    aim: 'Seeking a 12-month apprenticeship (alternance) – Cybersecurity & AI Engineer / Consultant',
    start: 'Available immediately | Schedule: 1 week at school / 1 week at work',
    jobs: [
      { company: 'Cloudiasys', context: 'Remote', role: 'Generative AI Engineer', date: 'Jul 2025 - Oct 2026', points: [
        'AI voice tutor in production (French, English, Arabic): real-time FastAPI, WebSocket and LangGraph pipeline, RAG and agents, **score computed by tested code**, not by the LLM',
        '**Monitoring and robustness**: RAGAS and Langfuse evaluation, **automatic alerts**, **usage guard** per user, pytest suites as **regression checks**',
        'Support agent with **escalation to a human**; **GDPR mapping** of data flows (voice, text, traces)' ] },
      { company: 'Darwin Partners', context: 'Structured data extraction', role: 'Freelance AI Engineer', date: 'Apr 2025 - Jun 2025', points: [
        '**Reliability**: multi-LLM fallback (LLaMA 3.1 70B, Mistral 7B), **automatic validation** and error classification, human review before export; extraction errors **-40%**' ] },
      { company: 'ODDO BHF', context: 'European investment bank', role: 'AI & Data Engineering Intern', date: 'Jul 2024 - Mar 2025', points: [
        '**GDPR-compliant pseudonymisation** before the LLM: sensitive entities detected with NER, replaced by stable aliases with **Faker**',
        'Access to PostgreSQL and SQL Server with **RBAC** and full **audit logging** for **financial compliance**',
        'AI assistant in production: latency **-75%**, **92%** transcription accuracy; AI-assisted CRM: manual entry **-87%**',
        'Azure deployment with CI/CD; RAG architecture presented to **4 company directors**' ] },
      { company: 'COGNIPATH', context: 'Addis Ababa, Ethiopia', role: 'ML & Data Engineer', date: 'Aug 2023 - Nov 2023', points: [
        'Multi-agent backend (LangChain) and RAG with Pinecone, **production monitoring** of LLMs with TruLens' ] },
      { company: 'AXELITES', context: '', role: 'ML Engineering Intern', date: 'Jun 2023 - Aug 2023', points: [
        'Fine-tuned multimodal models (BLIP-2, FLAN-T5 XXL), deployed on GCP and Azure with REST APIs and CI/CD' ] },
    ],
    project: { name: 'Secure client memory, multi-agent prototype (LangGraph, FastAPI, Mistral)', date: 'Dec 2026', points: [
      '**OWASP Top 10 for LLM** controls: **prompt injection guard**, Presidio and Faker masking, database-enforced permissions (**RLS**), **audit log**',
      'Three centralised sources, every briefing point cites its evidence, **the adviser makes the decision**; 87 tests, fictional data' ] },
    school: [
      ['CY Tech (CY Cergy Paris Université), iXcampus', 'Saint-Germain-en-Laye', "Specialized Master's (Mastère Spécialisé®), Cybersecurity & Smart Systems, as an apprentice", '2026 - 2027'],
      ["ESPRIT, École Supérieure Privée d'Ingénierie et de Technologies", '', 'Computer Science Engineering degree, Artificial Intelligence specialisation', '2020 - 2025'],
    ],
    skills: [
      ['Security & compliance', '**GDPR, pseudonymisation (Presidio, Faker), RBAC, RLS, JWT, audit logging, OWASP LLM**'],
      ['Generative AI & LLM', 'RAG, agents, LangGraph, LangChain, LlamaIndex, Azure OpenAI, Gemini, Claude, Mistral, LLaMA, vLLM, RAGAS, Langfuse'],
      ['Development & data', 'Python, SQL, Bash, TypeScript, FastAPI, Django, NestJS, PostgreSQL, SQL Server, MongoDB, Qdrant, Pinecone, pytest'],
      ['Cloud & DevOps', 'Azure, GCP, AWS SageMaker, Docker, Kubernetes, CI/CD (GitHub Actions, GitLab), MLflow'],
    ],
    awards: [
      ['2024', 'Google Cloud Gemini Hackathon, **1st place** (1,300+ participants, EMEA)'],
      ['2024', 'ODDO BHF AI Innovation Challenge, **1st place**'],
      ['2023', 'A2SV Generative AI Hackathon, **1st place** (866 teams, 47 countries)'],
    ],
    certs: [
      ['2024', '**Building AI-Based Cybersecurity Pipelines**, NVIDIA'],
      ['2024', 'MLOps Platforms: Amazon SageMaker & Azure ML, Duke University'],
      ['2023', 'Building Transformer-Based NLP Applications, NVIDIA'],
    ],
    languages: [['French', 'Fluent, daily professional use'], ['English', 'Fluent, written and spoken'], ['Arabic', 'Native']],
  },
  legal: ['Legal notice', 'Personal, non-commercial site published by Mohamed Aziz Omezine. Host: GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA. This site uses no cookies and no analytics.'],
};
