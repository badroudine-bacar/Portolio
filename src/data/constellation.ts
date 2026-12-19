export type Locale = "en" | "fr";

export const PROFILE = {
  name: "Badroudine Bacar",
  email: "badroudinebacar@gmail.com",
  github: "https://github.com/Badrouuu",
  githubLabel: "github.com/Badrouuu",
  linkedin: "https://www.linkedin.com/in/badroudine-bacar-a30800403/",
  linkedinLabel: "linkedin.com/in/badroudine-bacar-a30800403",
  badge: {
    en: "MSc AI & CS · EILCO '27 · Open to 6-month PFE (March 2027, Europe)",
    fr: "MSc IA & Info · EILCO '27 · Stage PFE 6 mois (Mars 2027, Europe)",
  },
  citizenship: {
    en: "French / EU Citizen (No Visa Required in EU/EEA)",
    fr: "Citoyen Français / UE (Aucun visa requis en UE/EEE)",
  },
  english: "English C1 (TOEIC 905/990)",
} as const;

export interface ProjectStage {
  step: string;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
}

export interface ProjectNodeData {
  id: string;
  shortLabel: string;
  title: string;
  category: Record<Locale, string>;
  color: string;
  /** 3D coordinates in latent space */
  position: [number, number, number];
  role: Record<Locale, string>;
  summary: Record<Locale, string>;
  metrics: Record<Locale, string[]>;
  skills: string[];
  architecture: ProjectStage[];
  github?: string;
  live?: string;
}

export interface SkillNodeData {
  id: string;
  label: string;
  /** 3D coordinates computed organically around / between connected projects */
  position: [number, number, number];
  projectIds: string[];
  isBridge: boolean;
  primaryColor: string;
}

export const PROJECT_NODES: ProjectNodeData[] = [
  {
    id: "phaseguard",
    shortLabel: "PhaseGuard",
    title: "PhaseGuard (VoxSync-Forensics)",
    category: {
      en: "Multimodal Deepfake Forensics",
      fr: "Forensique Deepfake Multimodal",
    },
    color: "#F43F5E",
    position: [-2.4, 3.1, 2.4],
    role: {
      en: "Multimodal ML & Systems Engineer (Dec 2026)",
      fr: "Ingénieur ML Multimodal & Systèmes (Déc. 2026)",
    },
    summary: {
      en: "Acoustic & lip-sync Talking-Head deepfake forensics pipeline comparing unimodal baselines vs 4-head Cross-Attention fusion under severe H.264/SNR/144p compression stress, with Grad-CAM & Mel saliency XAI, ONNX INT8 quantization, MLflow, FastAPI (REST/WS), and React/Vite dashboard.",
      fr: "Système forensique multimodal (Audio + Vidéo) de détection de deepfakes Talking-Head sous stress de compression (H.264 CRF 32, SNR 10 dB, 144p), avec fusion Cross-Attention, explicabilité Grad-CAM & Mel-Spectrogramme, quantification ONNX INT8, MLflow, FastAPI et dashboard React/Vite.",
    },
    metrics: {
      en: [
        "0.985 AUC / 6.37% EER (H.264)",
        "88.7ms P95 GPU · ONNX INT8 (-60%)",
        "Speaker-Disjoint · Grad-CAM XAI",
      ],
      fr: [
        "AUC 0.985 / EER 6.37% (H.264)",
        "88.7ms P95 GPU · ONNX INT8 (-60%)",
        "Zéro fuite locuteur · XAI Grad-CAM",
      ],
    },
    skills: [
      "Python",
      "PyTorch / WavLM",
      "ONNX & Grad-CAM",
      "MLflow",
      "FastAPI",
      "Docker",
      "TypeScript",
    ],
    architecture: [
      {
        step: "01",
        title: {
          en: "Speaker-Disjoint Split & ROI Extraction",
          fr: "Split Speaker-Disjoint & Extraction ROI",
        },
        detail: {
          en: "Zero-leakage speaker-disjoint splits verified by Pytest; 16 kHz audio windows + 25 FPS MediaPipe face & lip ROI.",
          fr: "Zéro fuite de données (locuteurs disjoints vérifiés par Pytest) ; fenêtres audio 16 kHz + MediaPipe visage/lèvres à 25 FPS.",
        },
      },
      {
        step: "02",
        title: {
          en: "WavLM-base+ & ResNet-18 + BiGRU Encoders",
          fr: "Encodeurs WavLM-base+ & ResNet-18 + BiGRU",
        },
        detail: {
          en: "Extracts acoustic phase/vocoder representations alongside FP16 spatial-temporal lip-sync dynamics.",
          fr: "Extrait les artefacts acoustiques de vocodeurs (WavLM) et la dynamique spatio-temporelle labiale (ResNet-18 FP16 + BiGRU).",
        },
      },
      {
        step: "03",
        title: {
          en: "4-Head Cross-Modal Attention & Stress Suite",
          fr: "Fusion Cross-Attention & Stress-Tests FFmpeg",
        },
        detail: {
          en: "Bidirectional cross-attention + cosine alignment benchmarked on 400 LAV-DF videos under H.264 CRF 32, 10 dB SNR, and 144p.",
          fr: "Cross-Attention bidirectionnelle évaluée sur 400 vidéos LAV-DF sous recompression H.264 CRF 32, bruit 10 dB et 144p.",
        },
      },
      {
        step: "04",
        title: {
          en: "ONNX INT8, Grad-CAM XAI & FastAPI/React",
          fr: "ONNX INT8, XAI Grad-CAM & FastAPI/React",
        },
        detail: {
          en: "INT8 quantization (-60% size, -75% CPU P95), facial Grad-CAM + Mel saliency overlays, Dockerized FastAPI REST/WebSocket & React/Vite UI.",
          fr: "Quantification INT8 (-60 % taille, -75 % P95 CPU), cartes Grad-CAM + spectrogramme Mel, API FastAPI REST/WS sous Docker & UI React/Vite.",
        },
      },
    ],
    github: "https://github.com/Badrouuu/PhaseGuard",
  },
  {
    id: "resumesquad",
    shortLabel: "ResumeSquad AI",
    title: "ResumeSquad AI",
    category: {
      en: "Multi-Agent & LLM-as-a-Judge",
      fr: "Système Multi-Agents & LLM-Judge",
    },
    color: "#8B5CF6",
    position: [-3.2, -2.9, -1.4],
    role: {
      en: "AI Systems Builder (Dec 2026)",
      fr: "Concepteur Systèmes IA (Déc. 2026)",
    },
    summary: {
      en: "Asynchronous 4-agent system (JobParser, Strategist, Tailor, Critic LLM-as-a-Judge) enforcing Pydantic v2 constrained decoding on Gemini 2.5 Flash for zero-hallucination ATS resume tailoring and Jinja2 LaTeX compilation.",
      fr: "Système multi-agents asynchrone à 4 agents (JobParser, Strategist, Tailor, Critic LLM-as-a-Judge) avec décodage contraint Pydantic v2 sur Gemini 2.5 Flash et génération LaTeX Jinja2 garantie sans hallucination.",
    },
    metrics: {
      en: [
        "100% Pydantic v2 compliance",
        "0% residual hallucinations",
        "~4.5s async 4-agent run",
      ],
      fr: [
        "100% conformité Pydantic v2",
        "0% hallucination résiduelle",
        "~4.5s pipeline 4-agents async",
      ],
    },
    skills: [
      "Python",
      "Gemini API / LLMs",
      "Pydantic v2 / Agents",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "Docker",
    ],
    architecture: [
      {
        step: "01",
        title: {
          en: "JobParser & Strategist Agents",
          fr: "Agents JobParser & Strategist",
        },
        detail: {
          en: "Extracts NER entities & prioritized ATS keywords, then computes semantic gap analysis against the validated candidate profile.",
          fr: "Extrait les entités et mots-clés ATS prioritaires, puis calcule l'alignement sémantique face au profil candidat validé.",
        },
      },
      {
        step: "02",
        title: {
          en: "TailorAgent & Pydantic v2 Contracts",
          fr: "TailorAgent & Contrats Pydantic v2",
        },
        detail: {
          en: "Synthesizes Google-XYZ impact bullets under strict Pydantic v2 constrained decoding (100% schema compliance).",
          fr: "Reformule les expériences au format Google XYZ sous décodage structuré strict Pydantic v2.",
        },
      },
      {
        step: "03",
        title: {
          en: "CriticAgent (LLM-as-a-Judge Audit Loop)",
          fr: "CriticAgent (Boucle d'Audit LLM-as-a-Judge)",
        },
        detail: {
          en: "Audits every claim against ground-truth profile data; triggers automated refinement if score <80% or any hallucination is flagged.",
          fr: "Vérifie chaque affirmation face aux données sources et relance une passe de correction si une hallucination est détectée.",
        },
      },
      {
        step: "04",
        title: {
          en: "Jinja2 LaTeX Engine & Next.js 15 Cockpit",
          fr: "Moteur LaTeX Jinja2 & Cockpit Next.js 15",
        },
        detail: {
          en: "Renders compilable Overleaf-ready .tex/PDF packages served via Dockerized FastAPI and Next.js 15 with GitHub Actions CI.",
          fr: "Génère le code .tex/PDF compilable via FastAPI, Next.js 15 et Docker Compose sous contrôle CI GitHub Actions.",
        },
      },
    ],
    github: "https://github.com/Badrouuu/ResumeSquad",
  },
  {
    id: "tcg-tracker",
    shortLabel: "TCG Tracker",
    title: "TCG Tracker",
    category: {
      en: "Event Automation & Scraping",
      fr: "Automatisation & Scraping",
    },
    color: "#FB923C",
    position: [-0.2, -3.3, 2.6],
    role: {
      en: "Full-Stack & Automation Engineer (Dec 2026)",
      fr: "Ingénieur Full-Stack & Automatisation (Déc. 2026)",
    },
    summary: {
      en: "Automated tournament chaser & ticket availability monitor for One Piece TCG, Pokémon, and Riftbound. Combines Next.js 16 API routes, Cheerio + Gemini AI extraction, 4×/day Playwright Chromium watchers, Firestore persistence, and 30-minute Discord alert crons via GitHub Actions.",
      fr: "Plateforme automatisée de veille tournois et billetteries (One Piece TCG, Pokémon, Riftbound). Combine Next.js 16, scraping Cheerio + Gemini AI, veilleur Playwright Chromium 4×/jour, Firestore et alertes Discord toutes les 30 min via GitHub Actions.",
    },
    metrics: {
      en: [
        "Live on Vercel",
        "3-Tier GitHub Actions Crons",
        "Playwright + Discord Alerts",
      ],
      fr: [
        "En ligne sur Vercel",
        "3 Crons GitHub Actions",
        "Playwright + Alertes Discord",
      ],
    },
    skills: [
      "TypeScript",
      "Next.js",
      "GCP / Firestore",
      "Gemini API / LLMs",
      "Playwright",
    ],
    architecture: [
      {
        step: "01",
        title: {
          en: "Daily Multi-Source Discovery",
          fr: "Découvreur Quotidien Multi-Sources",
        },
        detail: {
          en: "GitHub Actions cron (02:00 UTC) triggers secured Next.js API scrapers (Cheerio, chrono-node, Gemini) across Bandai, LimitlessTCG, and Riftbound.",
          fr: "Cron GitHub Actions (02h00 UTC) déclenchant les routes API Next.js (Cheerio, chrono-node, Gemini) sur Bandai, LimitlessTCG et Riftbound.",
        },
      },
      {
        step: "02",
        title: {
          en: "Playwright JS Ticket Watcher",
          fr: "Veilleur Billetteries Playwright",
        },
        detail: {
          en: "Headless Chromium script runs 4×/day to inspect JS-rendered ticketing platforms (Humanitix, Weeztix, OPE, Weezevent).",
          fr: "Script Chromium headless lancé 4×/jour pour surveiller les billetteries dynamiques (Humanitix, Weeztix, OPE, Weezevent).",
        },
      },
      {
        step: "03",
        title: {
          en: "Firestore State & Deduplication",
          fr: "Persistance Firestore & Déduplication",
        },
        detail: {
          en: "Persists normalized events and tracks sentReminders flags in Cloud Firestore with locked collection security rules.",
          fr: "Stocke les événements normalisés et l'état sentReminders dans Cloud Firestore avec règles de sécurité dédiées.",
        },
      },
      {
        step: "04",
        title: {
          en: "30-Min Discord Alerts & Vercel UI",
          fr: "Alertes Discord 30 min & UI Vercel",
        },
        detail: {
          en: "Sends J-3, J-1, H-1, and ticket-drop Discord notifications every 30 minutes alongside a public Next.js 16 calendar on Vercel.",
          fr: "Envoie les rappels Discord (J-3, J-1, H-1, ouverture) toutes les 30 minutes en complément du calendrier public Next.js 16 sur Vercel.",
        },
      },
    ],
    github: "https://github.com/Badrouuu/tcg-tracker",
    live: "https://tcg-tracker-etj1.vercel.app",
  },
  {
    id: "etiquette-jaune",
    shortLabel: "Étiquette Jaune",
    title: "Étiquette Jaune",
    category: {
      en: "Mobile CV & Serverless",
      fr: "CV Mobile & Serverless",
    },
    color: "#F59E0B",
    position: [-5.8, 0.0, 0.9],
    role: {
      en: "Founder & Lead Developer · PÉPITE / SNEE (Jun–Sep 2026)",
      fr: "Fondateur & Lead Dev · Programme PÉPITE / SNEE (Juin–Sept 2026)",
    },
    summary: {
      en: "On-device Computer Vision OCR mobile app parsing retail discount labels in <200ms offline, backed by serverless GCP Cloud Functions and Firestore.",
      fr: "Application mobile d'OCR Computer Vision embarqué extrayant les étiquettes de remise en <200ms hors-ligne, reliée à GCP Cloud Functions et Firestore.",
    },
    metrics: {
      en: ["<200ms on-device latency", "Offline ML Kit OCR", "Serverless GCP"],
      fr: ["Latence <200ms on-device", "OCR ML Kit hors-ligne", "GCP Serverless"],
    },
    skills: [
      "Python",
      "TypeScript",
      "Google ML Kit",
      "GCP / Firestore",
      "Flutter",
    ],
    architecture: [
      {
        step: "01",
        title: { en: "Flutter Camera Stream", fr: "Flux Caméra Flutter" },
        detail: {
          en: "Captures retail discount labels locally on mobile without raw image uploads.",
          fr: "Capture les étiquettes jaunes directement sur mobile sans envoi d'image brute.",
        },
      },
      {
        step: "02",
        title: { en: "On-Device Google ML Kit OCR", fr: "OCR Embarqué Google ML Kit" },
        detail: {
          en: "Extracts product, discount rate, price, and expiry date offline in <200ms.",
          fr: "Extrait produit, remise, prix final et DLC hors-ligne en moins de 200 ms.",
        },
      },
      {
        step: "03",
        title: { en: "TypeScript GCP Cloud Functions", fr: "GCP Cloud Functions (TS)" },
        detail: {
          en: "Validates normalized payloads and enforces domain rules serverlessly.",
          fr: "Valide les données normalisées et applique les règles métier en serverless.",
        },
      },
      {
        step: "04",
        title: { en: "Cloud Firestore Sync", fr: "Synchronisation Firestore" },
        detail: {
          en: "Persists structured offers in real time with automated expiry lifecycle.",
          fr: "Persiste les offres structurées en temps réel avec gestion du cycle DLC.",
        },
      },
    ],
    github: "https://github.com/Badrouuu/etiquette_jaune",
  },
  {
    id: "mlops-churn",
    shortLabel: "MLOps Churn",
    title: "MLOps Churn Pipeline",
    category: {
      en: "Production ML & Drift",
      fr: "ML en Production & Drift",
    },
    color: "#10B981",
    position: [5.2, 2.2, -0.5],
    role: {
      en: "AI & MLOps Engineer (Dec 2026)",
      fr: "Ingénieur IA & MLOps (Déc. 2026)",
    },
    summary: {
      en: "End-to-end reproducible ML lifecycle featuring FastAPI inference, Docker containerization, MLflow experiment tracking, Evidently AI data drift monitoring, and GitHub Actions CI.",
      fr: "Cycle de vie ML reproductible de bout en bout combinant inférence FastAPI, Docker, suivi d'expériences MLflow, monitoring de drift Evidently AI et CI GitHub Actions.",
    },
    metrics: {
      en: ["Automated drift alerts", "Containerized FastAPI", "Full CI/CD"],
      fr: ["Alertes drift automatisées", "FastAPI conteneurisé", "CI/CD complet"],
    },
    skills: [
      "Python",
      "FastAPI",
      "Docker",
      "MLflow",
      "Evidently AI",
      "Scikit-learn",
    ],
    architecture: [
      {
        step: "01",
        title: { en: "Reproducible Training & MLflow", fr: "Entraînement & Tracking MLflow" },
        detail: {
          en: "Versions datasets and logs Scikit-learn runs, hyperparameters, and model artifacts.",
          fr: "Versionne les données et trace les runs Scikit-learn, hyperparamètres et modèles.",
        },
      },
      {
        step: "02",
        title: { en: "Dockerized FastAPI Serving", fr: "Serving FastAPI sous Docker" },
        detail: {
          en: "Exposes typed real-time churn prediction endpoints inside a portable container.",
          fr: "Expose des endpoints de prédiction typés dans un conteneur Docker reproductible.",
        },
      },
      {
        step: "03",
        title: { en: "Evidently AI Drift Guard", fr: "Monitoring de Drift Evidently AI" },
        detail: {
          en: "Monitors production feature shifts against training baselines and triggers alerts.",
          fr: "Détecte les dérives statistiques entre référence et production pour alerter tôt.",
        },
      },
      {
        step: "04",
        title: { en: "GitHub Actions CI/CD", fr: "Pipeline CI/CD GitHub Actions" },
        detail: {
          en: "Runs automated Pytest schema, model, and API contract suites on every push.",
          fr: "Exécute automatiquement les suites Pytest (schémas, modèle, API) à chaque push.",
        },
      },
    ],
    github: "https://github.com/Badrouuu/mlops-churn-project",
  },
  {
    id: "vectorword",
    shortLabel: "VectorWord",
    title: "VectorWord / Guess-What",
    category: {
      en: "NLP & Semantic Search",
      fr: "NLP & Recherche Sémantique",
    },
    color: "#06B6D4",
    position: [4.4, -2.4, 1.8],
    role: {
      en: "Full-Stack AI Engineer (Nov 2026)",
      fr: "Ingénieur IA Full-Stack (Nov. 2026)",
    },
    summary: {
      en: "Multilingual (FR/EN) semantic similarity engine computing cosine similarity over cached Word2Vec embeddings (<50ms latency) with Next.js 15 and Supabase.",
      fr: "Moteur de similarité sémantique multilingue (FR/EN) calculant la similarité cosinus sur embeddings Word2Vec en cache (<50ms) avec Next.js 15 et Supabase.",
    },
    metrics: {
      en: ["<50ms cosine search", "FR/EN Word2Vec", "Dockerized API"],
      fr: ["Recherche cosinus <50ms", "Word2Vec FR/EN", "API Dockerisée"],
    },
    skills: [
      "Python",
      "FastAPI",
      "Word2Vec / NLP",
      "Docker",
      "TypeScript",
      "Next.js",
    ],
    architecture: [
      {
        step: "01",
        title: { en: "Next.js 15 Frontend", fr: "Interface Next.js 15" },
        detail: {
          en: "Submits multilingual word queries and renders live semantic proximity rankings.",
          fr: "Soumet les requêtes FR/EN et affiche le classement de proximité sémantique en direct.",
        },
      },
      {
        step: "02",
        title: { en: "Cached Word2Vec FastAPI Engine", fr: "Moteur FastAPI Word2Vec en Cache" },
        detail: {
          en: "Computes vector dot-product cosine similarity in <50ms inside a Docker container.",
          fr: "Calcule la similarité cosinus en <50ms au sein d'un microservice Python Dockerisé.",
        },
      },
      {
        step: "03",
        title: { en: "Supabase Persistence", fr: "Persistance Supabase" },
        detail: {
          en: "Manages sessions, target concepts, and multilingual query histories.",
          fr: "Gère les sessions, les concepts cibles et l'historique des parties.",
        },
      },
    ],
    github: "https://github.com/Badrouuu/Guess-What",
  },
  {
    id: "eilco-pic",
    shortLabel: "EILCO Platform",
    title: "EILCO Project Platform (PIC)",
    category: {
      en: "Full-Stack & Data",
      fr: "Full-Stack & Data",
    },
    color: "#3B82F6",
    position: [1.8, 3.6, -3.1],
    role: {
      en: "Backend & Data Lead (Oct 2026)",
      fr: "Lead Backend & Data (Oct. 2026)",
    },
    summary: {
      en: "Automated project allocation, grading, and defense scheduling platform built for EILCO engineering students and faculty.",
      fr: "Plateforme automatisée d'attribution de projets, d'évaluation et de planification des soutenances conçue pour les élèves-ingénieurs et enseignants de l'EILCO.",
    },
    metrics: {
      en: ["Automated scheduling", "Relational SQL schema", "Multi-role auth"],
      fr: ["Planification automatisée", "Schéma SQL relationnel", "Auth multi-rôles"],
    },
    skills: ["Python", "SQL / PostgreSQL", "TypeScript", "Docker"],
    architecture: [
      {
        step: "01",
        title: { en: "Relational PostgreSQL Schema", fr: "Schéma Relationnel PostgreSQL" },
        detail: {
          en: "Models students, supervisors, project choices, grading rubrics, and jury rooms.",
          fr: "Modélise étudiants, encadrants, vœux projets, grilles de notation et jurys.",
        },
      },
      {
        step: "02",
        title: { en: "Multi-Role Backend & Allocation", fr: "Backend Multi-Rôles & Attribution" },
        detail: {
          en: "Automates conflict-free defense slot scheduling and role-based grading workflows.",
          fr: "Automatise la planification sans conflit des soutenances et la saisie par rôle.",
        },
      },
      {
        step: "03",
        title: { en: "Automated Reporting Pipeline", fr: "Export & Reporting Automatisé" },
        detail: {
          en: "Generates consolidated grade sheets and jury schedules without manual spreadsheet work.",
          fr: "Génère les synthèses de notes et plannings jurys sans consolidation manuelle.",
        },
      },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Deterministically position Tier-2 Skill Satellite & Bridge Nodes    */
/* ------------------------------------------------------------------ */

const BRIDGE_OFFSETS: Record<string, [number, number, number]> = {
  Python: [0.0, 0.25, 0.3],
  Docker: [0.95, 1.25, -0.55],
  FastAPI: [1.55, -0.4, 0.9],
  TypeScript: [-1.45, 0.2, -0.35],
  MLflow: [1.35, 2.65, 0.85],
  "Next.js": [1.45, -2.75, 1.35],
  "GCP / Firestore": [-3.1, -1.75, 1.75],
  "Gemini API / LLMs": [-1.7, -3.15, 0.65],
};

function buildSkillNodes(projects: ProjectNodeData[]): SkillNodeData[] {
  const map = new Map<string, ProjectNodeData[]>();
  for (const p of projects) {
    for (const s of p.skills) {
      const list = map.get(s) ?? [];
      list.push(p);
      map.set(s, list);
    }
  }

  const singleCountByProj = new Map<string, number>();
  const singleTotalByProj = new Map<string, number>();

  for (const [, linked] of map.entries()) {
    if (linked.length === 1) {
      const pid = linked[0].id;
      singleTotalByProj.set(pid, (singleTotalByProj.get(pid) ?? 0) + 1);
    }
  }

  const nodes: SkillNodeData[] = [];

  for (const [skill, linked] of map.entries()) {
    const isBridge = linked.length > 1;

    if (isBridge) {
      const override = BRIDGE_OFFSETS[skill];
      if (override) {
        nodes.push({
          id: skill,
          label: skill,
          position: override,
          projectIds: linked.map((p) => p.id),
          isBridge: true,
          primaryColor: "#E2E8F0",
        });
      } else {
        const cx =
          linked.reduce((acc, p) => acc + p.position[0], 0) / linked.length;
        const cy =
          linked.reduce((acc, p) => acc + p.position[1], 0) / linked.length;
        const cz =
          linked.reduce((acc, p) => acc + p.position[2], 0) / linked.length;
        nodes.push({
          id: skill,
          label: skill,
          position: [cx * 0.72, cy * 0.72, cz * 0.72],
          projectIds: linked.map((p) => p.id),
          isBridge: true,
          primaryColor: "#E2E8F0",
        });
      }
    } else {
      const parent = linked[0];
      const idx = singleCountByProj.get(parent.id) ?? 0;
      singleCountByProj.set(parent.id, idx + 1);
      const total = singleTotalByProj.get(parent.id) ?? 1;

      const [px, py, pz] = parent.position;
      const len = Math.hypot(px, py, pz) || 1;
      const nx = px / len;
      const ny = py / len;
      const nz = pz / len;

      const angle = (idx / total) * Math.PI * 2 + 0.45;
      const radius = 1.95;
      const tx = -nz;
      const tz = nx;
      const tLen = Math.hypot(tx, tz) || 1;
      const ux = tx / tLen;
      const uz = tz / tLen;

      const sx = px + nx * 1.15 + Math.cos(angle) * radius * ux;
      const sy = py + ny * 0.65 + Math.sin(angle) * (radius * 0.78);
      const sz = pz + nz * 1.15 + Math.cos(angle) * radius * uz;

      nodes.push({
        id: skill,
        label: skill,
        position: [
          Number(sx.toFixed(2)),
          Number(sy.toFixed(2)),
          Number(sz.toFixed(2)),
        ],
        projectIds: [parent.id],
        isBridge: false,
        primaryColor: parent.color,
      });
    }
  }

  return nodes;
}

export const SKILL_NODES: SkillNodeData[] = buildSkillNodes(PROJECT_NODES);

export interface EducationItem {
  period: string;
  degree: Record<Locale, string>;
  school: Record<Locale, string>;
  notes: Record<Locale, string>;
}

export const EDUCATION_TIMELINE: EducationItem[] = [
  {
    period: "2024 – 2027",
    degree: {
      en: "MSc / Diplôme d'Ingénieur (ING3) — Computer Science & Artificial Intelligence",
      fr: "Diplôme d'Ingénieur (MSc / ING3) — Informatique & Intelligence Artificielle",
    },
    school: {
      en: "EILCO — École d'Ingénieurs du Littoral Côte d'Opale (Calais, France)",
      fr: "EILCO — École d'Ingénieurs du Littoral Côte d'Opale (Calais, France)",
    },
    notes: {
      en: "Final-year student specializing in AI & Big Data. Seeking a 6-month PFE internship in Europe (outside France) starting March 2027.",
      fr: "Dernière année spécialisation IA & Big Data. Recherche un stage PFE de 6 mois en Europe (hors France) dès mars 2027.",
    },
  },
  {
    period: "Jun – Sep 2026",
    degree: {
      en: "Founder & Lead Developer — Étiquette Jaune (PÉPITE / SNEE)",
      fr: "Fondateur & Lead Developer — Étiquette Jaune (PÉPITE / SNEE)",
    },
    school: {
      en: "French National Student-Entrepreneur Program",
      fr: "Statut National d'Étudiant-Entrepreneur (SNEE)",
    },
    notes: {
      en: "Built an offline on-device ML Kit OCR retail mobile app with serverless TypeScript GCP Cloud Functions and Firestore.",
      fr: "Conception d'une application mobile OCR embarqué ML Kit avec backend serverless TypeScript GCP Cloud Functions et Firestore.",
    },
  },
  {
    period: "2022 – 2024",
    degree: {
      en: "CPGE TSI — Preparatory Classes for Grandes Écoles",
      fr: "CPGE TSI — Classes Préparatoires aux Grandes Écoles",
    },
    school: {
      en: "Lycée Antonin Artaud (Marseille, France)",
      fr: "Lycée Antonin Artaud (Marseille, France)",
    },
    notes: {
      en: "Intensive two-year curriculum in Mathematics, Physics, Computer Science, and Engineering Sciences.",
      fr: "Formation intensive de deux ans en Mathématiques, Physique, Informatique et Sciences de l'Ingénieur.",
    },
  },
];

export const HUD_COPY = {
  en: {
    quickView: "Recruiter Quick View",
    copyEmail: "Copy Email",
    copied: "Email Copied",
    hint: "Drag to orbit · Scroll to zoom · Click any node to inspect architecture & metrics",
    activeSkillFilter: "Filtering by skill",
    clearFilter: "Reset",
    drawer: {
      metrics: "Impact & Benchmarks",
      architecture: "System Architecture",
      connectedSkills: "Connected Stack (Click to pivot)",
      sourceCode: "View on GitHub",
      resetView: "Reset Camera",
    },
    modal: {
      subtitle: "Executive Engineering CV · 6-Month PFE Internship (March 2027, Europe)",
      printPdf: "Print / Save PDF",
      close: "Close",
      projects: "Core Engineering Projects",
      skills: "Technical Stack",
      education: "Experience & Education",
      mobility: "Mobility & Languages",
    },
  },
  fr: {
    quickView: "Vue Recruteur / CV",
    copyEmail: "Copier Email",
    copied: "Email Copié",
    hint: "Glisser pour orbiter · Molette pour zoomer · Cliquer sur un nœud pour inspecter l'architecture",
    activeSkillFilter: "Filtre compétence",
    clearFilter: "Réinitialiser",
    drawer: {
      metrics: "Impact & Benchmarks",
      architecture: "Architecture Système",
      connectedSkills: "Stack Connectée (Cliquer pour filtrer)",
      sourceCode: "Voir sur GitHub",
      resetView: "Réinitialiser la vue",
    },
    modal: {
      subtitle: "Synthèse CV Ingénieur · Stage PFE 6 mois (Mars 2027, Europe hors France)",
      printPdf: "Imprimer / PDF",
      close: "Fermer",
      projects: "Projets d'Ingénierie Phares",
      skills: "Stack Technique",
      education: "Expérience & Formation",
      mobility: "Mobilité & Langues",
    },
  },
} as const;
