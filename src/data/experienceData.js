// Dates au format AAAA-MM ; sans `end`, le poste est en cours.
export const experienceData = {
    work: [
        {
            id: 'scoinvestigator',
            organization: 'Scoinvestigator AI',
            start: '2026-03',
            url: 'https://www.scoinvestigator.com/',
            role: { fr: 'Fondateur & Lead AI Engineer', en: 'Founder & Lead AI Engineer' },
            mode: { fr: 'À distance', en: 'Remote' },
            points: {
                fr: [
                    'Plateforme de co-investigation scientifique : recherche d\'articles, analyse de documents et synthèse de preuves.',
                    'Workflows multi-agents LangGraph pour repérer les contradictions, les lacunes de recherche et explorer des hypothèses.',
                    'Recherche vectorielle avec Qdrant, frontend Next.js et backend Python/FastAPI.',
                ],
                en: [
                    'Scientific co-investigator platform: paper search, document ingestion, and evidence synthesis.',
                    'LangGraph multi-agent workflows for contradiction detection, research-gap discovery, and hypothesis exploration.',
                    'Vector search with Qdrant, Next.js frontend, and Python/FastAPI backend.',
                ],
            },
        },
        {
            id: 'toloka',
            organization: 'Toloka Annotators',
            start: '2026-04',
            role: { fr: 'Vision Data Intelligence Specialist', en: 'Vision Data Intelligence Specialist' },
            mode: { fr: 'Temps partiel, à distance', en: 'Part-time, remote' },
            points: {
                fr: ['Annotation et contrôle qualité de données visuelles destinées à l\'entraînement et à l\'évaluation de modèles d\'IA.'],
                en: ['Annotation and quality review of visual data used to train and evaluate AI models.'],
            },
        },
        {
            id: 'flyrank',
            organization: 'FlyRank AI',
            start: '2026-07',
            end: '2026-08',
            url: 'https://damasoumana1.github.io/flyrank-ml-internship-july2026/',
            role: { fr: 'Stagiaire Machine Learning Engineering', en: 'Machine Learning Engineering Intern' },
            mode: { fr: 'Temps partiel, à distance', en: 'Part-time, remote' },
            points: {
                fr: [
                    'Classement de contenus à actualiser à partir de 176 737 enregistrements de recherche pseudonymisés.',
                    'Precision@50 de 0,86 avec un Random Forest, contre 0,16 pour la règle de référence (taux de base : 0,45), sur des clients exclus de l\'entraînement.',
                    'Pipeline reproductible (Python, DuckDB, pandas, scikit-learn), contrôle des fuites de données et rapport public.',
                ],
                en: [
                    'Ranked content for refresh review using 176,737 pseudonymized search-performance records.',
                    'Precision@50 of 0.86 with a Random Forest versus 0.16 for the rule-based baseline (base rate: 0.45), on clients held out from training.',
                    'Reproducible pipeline (Python, DuckDB, pandas, scikit-learn), data leakage checks, and a public report.',
                ],
            },
        },
        {
            id: 'silma',
            organization: 'Silma SAS',
            start: '2025-05',
            role: { fr: 'Développeur Web & Mobile, Ingénieur ML/DL', en: 'Web & Mobile Developer, ML/DL Engineer' },
            mode: { fr: 'Freelance, hybride, Ouagadougou', en: 'Freelance, hybrid, Ouagadougou' },
            points: {
                fr: [
                    'Plateforme de crowdfunding Leydi (déc. 2025 – mars 2026) : authentification JWT et MFA, gestion des rôles et validation KYC.',
                    'Paiements via LigdiCash, Moov Money, Orange Money, Telecel et Wave, avec gestion des webhooks.',
                    'Messagerie temps réel (Socket.io), parcours de don et d\'investissement, contrats et reçus générés automatiquement.',
                    'Application de gestion BIMADES (2025) : tableaux de bord, API REST, chatbot et génération de certificats.',
                ],
                en: [
                    'Leydi crowdfunding platform (Dec 2025 – Mar 2026): JWT and MFA authentication, role-based access control, and KYC validation.',
                    'Payments through LigdiCash, Moov Money, Orange Money, Telecel, and Wave, with webhook management.',
                    'Real-time messaging (Socket.io), donation and investment flows, and automatically generated contracts and receipts.',
                    'BIMADES management app (2025): dashboards, REST APIs, chatbot, and certificate generation.',
                ],
            },
        },
        {
            id: 'yaangre-2024',
            organization: 'Yaangre Tech',
            start: '2024-08',
            end: '2024-10',
            role: { fr: 'Stagiaire Développement Mobile', en: 'Mobile Development Intern' },
            mode: { fr: 'Ouagadougou, sur site', en: 'Ouagadougou, on-site' },
            points: {
                fr: ['Application mobile Flutter pour apprendre les verbes irréguliers anglais.'],
                en: ['Flutter mobile app for learning English irregular verbs.'],
            },
        },
        {
            id: 'yaangre-2023',
            organization: 'Yaangre Tech',
            start: '2023-08',
            end: '2023-10',
            role: { fr: 'Stagiaire Développement Logiciel', en: 'Software Development Intern' },
            mode: { fr: 'Ouagadougou, sur site', en: 'Ouagadougou, on-site' },
            points: {
                fr: ['Logiciel Python de transfert local de données et contribution à une application web de gestion communautaire.'],
                en: ['Python software for local data transfer and contributions to a community management web app.'],
            },
        },
    ],
    community: [
        {
            id: 'pytorch',
            organization: 'PyTorch Foundation',
            start: '2026-09',
            url: 'https://www.credly.com/badges/e6337d3f-84dd-4179-8cf3-3b4f56ba4e1a',
            role: { fr: 'PyTorch Foundation Ambassador', en: 'PyTorch Foundation Ambassador' },
            points: {
                fr: ['Mandat 2026–2028 : animation de la communauté et partage de connaissances autour de PyTorch et de l\'IA open source.'],
                en: ['2026–2028 term: community engagement and knowledge sharing around PyTorch and open-source AI.'],
            },
        },
        {
            id: 'atlas',
            organization: 'Atlas AI Institute',
            start: '2026-10',
            role: { fr: 'Représentant pays, Burkina Faso', en: 'Country Representative, Burkina Faso' },
            points: {
                fr: ['Représentation de l\'institut au Burkina Faso et lien avec la communauté locale de l\'IA.'],
                en: ['Represent the institute in Burkina Faso and liaise with the local AI community.'],
            },
        },
        {
            id: 'global-south',
            organization: 'Global South AI Policy Coalition',
            start: '2026-09',
            role: { fr: 'Membre fondateur', en: 'Founding Member' },
            points: {
                fr: ['Communauté internationale engagée pour une gouvernance responsable de l\'IA dans les pays du Sud.'],
                en: ['International community advancing responsible AI governance across the Global South.'],
            },
        },
        {
            id: 'undp',
            organization: 'UNDP / PNUD',
            start: '2026-06',
            end: '2026-12',
            role: { fr: 'Ambassadeur étudiant', en: 'Student Ambassador' },
            points: {
                fr: ['Promotion des ODD, de l\'IA responsable et de la transformation numérique auprès des étudiants et des jeunes.'],
                en: ['Promoted the SDGs, responsible AI, and digital transformation among students and young people.'],
            },
        },
        {
            id: 'codeurs',
            organization: '10000 Codeurs Burkina Faso',
            start: '2024-09',
            role: { fr: 'Ambassadeur & Reporting Lead', en: 'Ambassador & Reporting Lead' },
        },
        {
            id: 'ftl',
            organization: 'Frontier Tech Leaders, UNDP ICPSD',
            start: '2024-08',
            end: '2025-06',
            role: { fr: 'Fellow ML, puis Volontaire ONU', en: 'ML Fellow, then UN Volunteer' },
            points: {
                fr: ['Appui aux bootcamps de Machine Learning, suivi des participants et jury des projets de fin de formation.'],
                en: ['Supported Machine Learning bootcamps, tracked participants, and served on the capstone jury.'],
            },
        },
    ],
};
