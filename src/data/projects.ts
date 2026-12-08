import type { L } from '../i18n/LanguageContext'
import yoloDetections from '../assets/projects/yolo-detections.webp'
import yoloMetrics from '../assets/projects/yolo-metrics.webp'
import yoloConfig from '../assets/projects/yolo-config.webp'
import breastCancerCorrelation from '../assets/projects/breast-cancer-correlation.webp'

export interface ProjectImage {
  src: string
  alt: L
  /** `contain` keeps charts fully visible, `cover` fills the frame. */
  fit?: 'cover' | 'contain'
  position?: string
}

export interface ProjectLink {
  label: L
  href: string
}

export interface Project {
  id: string
  category: L
  title: L
  description: L
  /** Longer context shown in the details dialog. */
  overview: L
  features: L[]
  technologies: string[]
  /** Real screenshots or outputs taken from the repository. */
  images?: ProjectImage[]
  /** Processing steps drawn as a diagram when no screenshot exists. */
  pipeline: L[]
  /** Only results that can be checked in the repository. */
  results?: { value: string; label: L }[]
  resultsSource?: L
  github: string
  extraLinks?: ProjectLink[]
  /** Set only when a live demo really exists. */
  demo?: string
}

export const featuredProjects: Project[] = [
  {
    id: 'yolo',
    category: { en: 'Computer Vision · Master thesis', fr: 'Vision par ordinateur · Mémoire de Master' },
    title: { en: 'YOLO Family Benchmarking', fr: 'Benchmark de la famille YOLO' },
    description: {
      en: 'Survey and comparison of successive YOLO generations for object detection, backed by a web platform that runs the models side by side on the same image.',
      fr: "Étude et comparaison des générations successives de YOLO pour la détection d'objets, avec une plateforme web qui exécute les modèles côte à côte sur la même image.",
    },
    overview: {
      en: 'Final-year project of the Master in Data Science and Intelligent Systems ("Survey on Object Detection: YOLO Family of Models"). It pairs a literature review of the YOLO architectures with a benchmarking platform built to compare them under identical conditions.',
      fr: "Projet de fin d'études du Master Sciences des Données et Systèmes Intelligents (« Survey on Object Detection: YOLO Family of Models »). Il associe un état de l'art des architectures YOLO à une plateforme de benchmark conçue pour les comparer dans des conditions identiques.",
    },
    features: [
      {
        en: 'Literature review of the YOLO family, from YOLOv1 to the most recent releases.',
        fr: "État de l'art de la famille YOLO, de YOLOv1 aux versions les plus récentes.",
      },
      {
        en: 'Flask web interface to upload an image and select the models to compare.',
        fr: 'Interface web Flask pour charger une image et sélectionner les modèles à comparer.',
      },
      {
        en: 'Adapter layer that runs Ultralytics, YOLOX, YOLO-NAS and YOLOv4 models through one interface.',
        fr: "Couche d'adaptateurs qui exécute les modèles Ultralytics, YOLOX, YOLO-NAS et YOLOv4 via une interface unique.",
      },
      {
        en: 'Per-model metrics: inference time, FPS, average confidence and number of detections.',
        fr: "Métriques par modèle : temps d'inférence, FPS, confiance moyenne et nombre de détections.",
      },
      {
        en: 'Annotated outputs displayed side by side for visual comparison.',
        fr: 'Résultats annotés affichés côte à côte pour une comparaison visuelle.',
      },
    ],
    technologies: ['Python', 'YOLO', 'Computer Vision', 'Deep Learning', 'Flask', 'PyTorch', 'Ultralytics'],
    images: [
      {
        src: yoloDetections,
        alt: {
          en: 'Benchmark platform showing the same street scene annotated by nine YOLO models with their detection counts',
          fr: 'Plateforme de benchmark affichant la même scène de rue annotée par neuf modèles YOLO avec leur nombre de détections',
        },
        position: 'top',
      },
      {
        src: yoloMetrics,
        alt: {
          en: 'Charts comparing inference time, average confidence, FPS and number of detections across YOLO models',
          fr: "Graphiques comparant le temps d'inférence, la confiance moyenne, les FPS et le nombre de détections entre modèles YOLO",
        },
        position: 'top',
      },
      {
        src: yoloConfig,
        alt: {
          en: 'Configuration screen of the YOLO Benchmark Comparator with image upload and model selection',
          fr: "Écran de configuration du YOLO Benchmark Comparator avec chargement d'image et sélection des modèles",
        },
        position: 'top',
      },
    ],
    pipeline: [
      { en: 'Image', fr: 'Image' },
      { en: 'Model selection', fr: 'Sélection des modèles' },
      { en: 'Adapter', fr: 'Adaptateur' },
      { en: 'Inference', fr: 'Inférence' },
      { en: 'Metrics', fr: 'Métriques' },
      { en: 'Comparison', fr: 'Comparaison' },
    ],
    github: 'https://github.com/farahbanhakeia/yolo-family-benchmarking-pfe',
    extraLinks: [
      {
        label: { en: 'Platform code', fr: 'Code de la plateforme' },
        href: 'https://github.com/farahbanhakeia/yolo-benchmark',
      },
    ],
  },
  {
    id: 'translator',
    category: { en: 'NLP · Neural machine translation', fr: 'NLP · Traduction neuronale' },
    title: { en: 'Document Translation Application', fr: 'Application de traduction de documents' },
    description: {
      en: 'Web application that translates PDF and Word documents with a neural machine translation model and returns the result as Word and PDF files.',
      fr: 'Application web qui traduit des documents PDF et Word avec un modèle de traduction neuronale et restitue le résultat en fichiers Word et PDF.',
    },
    overview: {
      en: 'A Streamlit application built around MarianMT, a pre-trained Transformer encoder-decoder from Helsinki-NLP available on Hugging Face. It is a specialized translation model, not a general-purpose LLM.',
      fr: "Une application Streamlit construite autour de MarianMT, un Transformer encodeur-décodeur pré-entraîné de Helsinki-NLP disponible sur Hugging Face. Il s'agit d'un modèle de traduction spécialisé, et non d'un LLM généraliste.",
    },
    features: [
      { en: 'Upload of PDF or Word (DOCX) documents.', fr: 'Chargement de documents PDF ou Word (DOCX).' },
      {
        en: 'Automatic text extraction with pdfplumber and python-docx.',
        fr: 'Extraction automatique du texte avec pdfplumber et python-docx.',
      },
      { en: 'Choice of source and target languages.', fr: 'Choix des langues source et cible.' },
      {
        en: 'Batch translation to handle long documents, with a progress indicator.',
        fr: 'Traduction par lots pour traiter les longs documents, avec indicateur de progression.',
      },
      {
        en: 'Download of the translated document in DOCX and PDF.',
        fr: 'Téléchargement du document traduit en DOCX et PDF.',
      },
    ],
    technologies: ['Python', 'Streamlit', 'MarianMT', 'Hugging Face Transformers', 'pdfplumber', 'python-docx', 'ReportLab'],
    pipeline: [
      { en: 'PDF / DOCX', fr: 'PDF / DOCX' },
      { en: 'Text extraction', fr: 'Extraction du texte' },
      { en: 'Tokenization', fr: 'Tokenisation' },
      { en: 'MarianMT', fr: 'MarianMT' },
      { en: 'Decoding', fr: 'Décodage' },
      { en: 'DOCX + PDF', fr: 'DOCX + PDF' },
    ],
    github: 'https://github.com/farahbanhakeia/LLM-Document-Translator',
  },
  {
    id: 'breast-cancer',
    category: { en: 'Machine Learning · Healthcare', fr: 'Machine Learning · Santé' },
    title: { en: 'Breast Cancer Prediction', fr: 'Prédiction du cancer du sein' },
    description: {
      en: 'Classification of breast tumors as benign or malignant from the Breast Cancer Wisconsin (Diagnostic) dataset, with a Streamlit app for interactive prediction.',
      fr: 'Classification de tumeurs du sein, bénignes ou malignes, à partir du jeu de données Breast Cancer Wisconsin (Diagnostic), avec une application Streamlit de prédiction interactive.',
    },
    overview: {
      en: 'Four classifiers suited to small datasets are tuned and compared: linear SVM, logistic regression, KNN and Naive Bayes. The trained models are saved and served through a Streamlit interface.',
      fr: 'Quatre classifieurs adaptés aux petits jeux de données sont optimisés et comparés : SVM linéaire, régression logistique, KNN et Naive Bayes. Les modèles entraînés sont sauvegardés et servis via une interface Streamlit.',
    },
    features: [
      {
        en: 'Data cleaning and correlation analysis of the tumor features.',
        fr: 'Nettoyage des données et analyse de corrélation des caractéristiques tumorales.',
      },
      {
        en: 'Scikit-learn pipelines with standardization and GridSearchCV tuning.',
        fr: 'Pipelines Scikit-learn avec standardisation et optimisation par GridSearchCV.',
      },
      {
        en: 'Evaluation with stratified 5-fold cross-validation and classification reports.',
        fr: 'Évaluation par validation croisée stratifiée à 5 plis et rapports de classification.',
      },
      {
        en: 'Streamlit app: enter the measurements, choose a model, get the prediction and its probability.',
        fr: 'Application Streamlit : saisie des mesures, choix du modèle, prédiction et probabilité associée.',
      },
    ],
    technologies: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit', 'SVM', 'Logistic Regression', 'KNN', 'Naive Bayes'],
    images: [
      {
        src: breastCancerCorrelation,
        alt: {
          en: 'Correlation matrix of the tumor features produced in the project notebook',
          fr: 'Matrice de corrélation des caractéristiques tumorales produite dans le notebook du projet',
        },
        fit: 'cover',
        position: 'left top',
      },
    ],
    pipeline: [
      { en: 'Clinical data', fr: 'Données cliniques' },
      { en: 'Cleaning', fr: 'Nettoyage' },
      { en: 'Scaling', fr: 'Standardisation' },
      { en: 'Grid search', fr: 'Grid search' },
      { en: 'Evaluation', fr: 'Évaluation' },
      { en: 'Streamlit app', fr: 'App Streamlit' },
    ],
    results: [
      {
        value: '99.1%',
        label: { en: 'test accuracy, linear SVM (114 samples)', fr: 'accuracy test, SVM linéaire (114 échantillons)' },
      },
      {
        value: '97.4%',
        label: { en: 'mean accuracy, 5-fold cross-validation', fr: 'accuracy moyenne, validation croisée 5 plis' },
      },
    ],
    resultsSource: {
      en: 'Figures read from the outputs of Final.ipynb in the repository.',
      fr: 'Chiffres lus dans les sorties de Final.ipynb, dans le dépôt.',
    },
    github: 'https://github.com/farahbanhakeia/breast_cancer_prediction',
  },
  {
    id: 'planning',
    category: { en: 'Optimization · Full stack', fr: 'Optimisation · Full stack' },
    title: { en: 'Academic Planning Optimization', fr: 'Optimisation de la planification académique' },
    description: {
      en: 'Constraint-based platform that generates conflict-free semester timetables from groups, trainers, rooms and modules, then lets staff adjust them.',
      fr: 'Plateforme à base de contraintes qui génère des emplois du temps semestriels sans conflit à partir des groupes, formateurs, salles et modules, puis permet de les ajuster.',
    },
    overview: {
      en: 'Built for a CMC training center (Cité des Métiers et des Compétences). A React single-page application talks to a Node.js / Express REST API backed by MongoDB; a backtracking solver with heuristics places the sessions.',
      fr: "Conçue pour un centre de formation CMC (Cité des Métiers et des Compétences). Une application React monopage dialogue avec une API REST Node.js / Express adossée à MongoDB ; un solveur par backtracking avec heuristiques place les séances.",
    },
    features: [
      {
        en: 'Automatic generation of semester timetables with a backtracking constraint solver.',
        fr: "Génération automatique des plannings semestriels par un solveur de contraintes à backtracking.",
      },
      {
        en: 'Constraints on trainer availability, room occupancy, group schedules and module hour volumes.',
        fr: 'Contraintes de disponibilité des formateurs, occupation des salles, emplois du temps des groupes et volumes horaires des modules.',
      },
      {
        en: 'Manual planning editor with drag and drop and real-time validation.',
        fr: 'Éditeur de planning manuel avec glisser-déposer et validation en temps réel.',
      },
      {
        en: 'Multi-department access with JWT authentication and roles.',
        fr: 'Accès multi-départements avec authentification JWT et rôles.',
      },
      {
        en: 'Session tracking, hour-volume progress and PDF / Excel export.',
        fr: "Suivi des séances, avancement des volumes horaires et export PDF / Excel.",
      },
    ],
    technologies: ['CSP', 'React', 'Node.js', 'Express.js', 'MongoDB', 'REST API', 'JWT'],
    pipeline: [
      { en: 'Groups · Trainers', fr: 'Groupes · Formateurs' },
      { en: 'Rooms · Modules', fr: 'Salles · Modules' },
      { en: 'Constraints', fr: 'Contraintes' },
      { en: 'CSP solver', fr: 'Solveur CSP' },
      { en: 'Timetable', fr: 'Emploi du temps' },
    ],
    github: 'https://github.com/farahbanhakeia/cmc-planning-platform',
  },
  {
    id: 'face-auth',
    category: { en: 'Computer Vision · Security', fr: 'Vision par ordinateur · Sécurité' },
    title: { en: 'Face Recognition Authentication', fr: 'Authentification par reconnaissance faciale' },
    description: {
      en: 'Biometric authentication based on ArcFace face embeddings, with hybrid AES + RSA encryption protecting the stored embeddings.',
      fr: 'Authentification biométrique fondée sur les embeddings faciaux ArcFace, avec un chiffrement hybride AES + RSA protégeant les embeddings stockés.',
    },
    overview: {
      en: 'A face is converted into an ArcFace embedding and compared to enrolled identities with cosine distance. Embeddings are encrypted at rest with AES, and the AES key is itself protected with RSA.',
      fr: "Un visage est converti en embedding ArcFace puis comparé aux identités enregistrées par distance cosinus. Les embeddings sont chiffrés au repos avec AES, et la clé AES est elle-même protégée par RSA.",
    },
    features: [
      {
        en: 'ArcFace embeddings extracted with DeepFace.',
        fr: 'Embeddings ArcFace extraits avec DeepFace.',
      },
      {
        en: 'Identity matching by cosine distance against a decision threshold.',
        fr: "Identification par distance cosinus face à un seuil de décision.",
      },
      {
        en: 'Three input modes: webcam, video file and still image.',
        fr: "Trois modes d'entrée : webcam, fichier vidéo et image.",
      },
      {
        en: 'Hybrid cryptography: AES for the embeddings, RSA-OAEP for the AES key.',
        fr: 'Cryptographie hybride : AES pour les embeddings, RSA-OAEP pour la clé AES.',
      },
    ],
    technologies: ['Python', 'Computer Vision', 'Deep Learning', 'ArcFace', 'DeepFace', 'OpenCV', 'AES / RSA'],
    pipeline: [
      { en: 'Face', fr: 'Visage' },
      { en: 'Detection', fr: 'Détection' },
      { en: 'ArcFace embedding', fr: 'Embedding ArcFace' },
      { en: 'AES + RSA', fr: 'AES + RSA' },
      { en: 'Cosine matching', fr: 'Comparaison cosinus' },
      { en: 'Authentication', fr: 'Authentification' },
    ],
    github: 'https://github.com/farahbanhakeia/secure-face-authentication',
  },
]

export interface OtherProject {
  title: L
  description: L
  tags: string[]
  github: string
}

export const otherProjects: OtherProject[] = [
  {
    title: { en: 'AI Crisis Manager', fr: 'AI Crisis Manager' },
    description: {
      en: 'Multi-agent AI system for urban crisis simulation, decision-making and emergency resource optimization.',
      fr: "Système d'IA multi-agents pour la simulation de crises urbaines, la prise de décision et l'optimisation des ressources d'urgence.",
    },
    tags: ['Python', 'Multi-Agent', 'Optimization'],
    github: 'https://github.com/farahbanhakeia/AI-CRISIS-MANAGER',
  },
  {
    title: { en: 'TSP UAV Optimization', fr: 'Optimisation TSP pour UAV' },
    description: {
      en: 'Traveling Salesman Problem applied to a UAV in an IoT context, comparing Grey Wolf Optimizer, Cuckoo Search and Tabu Search.',
      fr: "Problème du voyageur de commerce appliqué à un UAV dans un contexte IoT, comparant Grey Wolf Optimizer, Cuckoo Search et Tabu Search.",
    },
    tags: ['Python', 'Metaheuristics', 'GWO · CS · TS'],
    github: 'https://github.com/farahbanhakeia/TSP-UAV-Optimization-Algorithms-GWO-CS-TS-',
  },
  {
    title: { en: 'Ultra-Marathon Data Analysis', fr: "Analyse de données d'ultra-marathon" },
    description: {
      en: 'Exploratory analysis of runner performance on 50 km and 50 mi races with Pandas, Seaborn and Matplotlib.',
      fr: 'Analyse exploratoire des performances des coureurs sur des courses de 50 km et 50 mi avec Pandas, Seaborn et Matplotlib.',
    },
    tags: ['Python', 'Pandas', 'EDA'],
    github: 'https://github.com/farahbanhakeia/Ultra-marathon-running-data-analyst-explory-',
  },
]
