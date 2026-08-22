// Données complètes des produits ABENES

export const categories = [
  {
    id: 'equipements-labo',
    name: 'Équipements de Laboratoires',
    slug: 'equipements-de-laboratoires',
    image: '/images/equipements_de_labo_new.jpg',
    description: 'Nous offrons aux professionnels de la santé une gamme variée de produits.',
    subcategories: [
      {
        id: 'analyse-urine',
        name: 'Analyse d\'Urine',
        slug: 'analyse-durine',
        products: [
          {
            id: 1,
            name: 'Analyseur d\'urine Combilyzer 13',
            slug: 'analyseur-durine-combilyzer-13',
            image: '/images/analyseur-durine-combilyzer-13.jpeg',
            description: 'Des systèmes d\'analyse d\'urine pour le traitement semi-automatisé sont disponibles pour les bandelettes de test Combina 11 S et Combina 13.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'biologie-moleculaire',
        name: 'Biologie Moléculaire',
        slug: 'biologie-moleculaire',
        products: [
          {
            id: 2,
            name: 'Système Moléculaire HumaLoop T-M',
            slug: 'systeme-moleculaire-humaloop-tm',
            image: '/images/Systeme-Moleculaire-de-diagnostic-de-la-tuberculose-et-du-paludisme-humaloop-T-M.jpeg',
            description: 'Système moléculaire de diagnostic de la tuberculose et du paludisme.',
            price: 'Prix sur demande',
          },
          {
            id: 3,
            name: 'Système Moléculaire HumaTurb CA',
            slug: 'systeme-moleculaire-humaturb-ca',
            image: '/images/Systeme-Moleculaire-de-diagnostic-de-la-tuberculose-et-du-paludisme-humaturb-ca.jpeg',
            description: 'Système moléculaire de diagnostic de la tuberculose et du paludisme.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'clia',
        name: 'Équipements CLIA',
        slug: 'equipements-clia',
        products: [
          {
            id: 4,
            name: 'Semi-Automate Immuno-dosage HumaFIA',
            slug: 'semi-automate-immuno-dosage-humafia',
            image: '/images/Semi-Automate-immuno-dosage-humafia.jpeg',
            description: 'Semi-automate d\'immuno-dosage pour analyses CLIA.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'hematologie',
        name: 'Équipements d\'Hématologie',
        slug: 'equipements-dhematologie',
        products: [
          {
            id: 5,
            name: 'Automate d\'Hématologie HumaCount 5D',
            slug: 'automate-dhematologie-hmacount-5d',
            image: '/images/Automate-dHematologie-hmacount-5d.png',
            description: 'Le HumaCount 5DCRP offre la possibilité de mesurer simultanément la CRP et les paramètres de différenciation en 5 populations.',
            price: 'Prix sur demande',
          },
          {
            id: 6,
            name: 'Automate d\'Hématologie HumaCount 30TS',
            slug: 'automate-dhematologie-humacount-30ts',
            image: '/images/Automate-dhematologie-humacount-30ts.jpeg',
            description: 'Le HumaCount 30TS est le meilleur choix pour les petits laboratoires exigeants.',
            price: 'Prix sur demande',
          },
          {
            id: 7,
            name: 'Automate d\'Hématologie HumaCount 5L',
            slug: 'automate-dhematologie-humacount-5l',
            image: '/images/Automate-dhematologie-humacount-5l.jpeg',
            description: 'Associant détecteurs à impédance et technologie laser de pointe.',
            price: 'Prix sur demande',
          },
          {
            id: 8,
            name: 'Automate d\'Hématologie HumaCount 80TS',
            slug: 'automate-dhematologie-humacount-80ts',
            image: '/images/Automate-dhematologie-humacount-80ts.jpeg',
            description: 'Automate d\'hématologie haute performance pour laboratoires.',
            price: 'Prix sur demande',
          },
          {
            id: 9,
            name: 'Automate de Vitesse de Sédimentation HumaRate 24PT',
            slug: 'automate-de-vitesse-de-sedimentation-humasrate-24pt',
            image: '/images/Automate-de-Vitesse-de-sedimentation-humasrate-24pt.jpeg',
            description: 'Automate de mesure de vitesse de sédimentation.',
            price: 'Prix sur demande',
          },
          {
            id: 10,
            name: 'Centrifugeuse à Hématocrite HemaX HCT',
            slug: 'centrifugeuse-a-hematocrite-humax-hct',
            image: '/images/Centrifugeuse-a-Hematocrite-humax-hct.jpg',
            description: 'Centrifugeuse spécialisée pour hématocrite.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'hemostase',
        name: 'Équipements d\'Hémostase',
        slug: 'equipements-dhemostase',
        products: [
          {
            id: 11,
            name: 'Automate d\'Hémostase HumaClot Pro',
            slug: 'automate-dhemostase-humaclot-pro',
            image: '/images/Automate-dhemostase-humaclot-pro.jpeg',
            description: 'Automate d\'hémostase haut de gamme.',
            price: 'Prix sur demande',
          },
          {
            id: 12,
            name: 'Semi-Automate d\'Hémostase HumaClot Duo Plus',
            slug: 'semi-automate-dhemostase-humaclot-duo-plus',
            image: '/images/Semi-automate-dhemostase-humaclot-duo-plus.jpg',
            description: 'Semi-automate d\'hémostase compact et efficace.',
            price: 'Prix sur demande',
          },
          {
            id: 13,
            name: 'Semi-Automate d\'Hémostase HumaClot Junior',
            slug: 'semi-automate-dhemostase-humaclot-junior',
            image: '/images/Semi-Automate-dhemostase-humaclot-junior.jpeg',
            description: 'Le HumaClot Junior est un semi-automate d\'hémostase compact.',
            price: 'Prix sur demande',
            images: [
              '/images/Semi-Automate-dhemostase-humaclot-junior.jpeg',
              '/images/Semi-Automate-dhemostase-humaclot-junior-1.jpeg',
              '/images/Semi-Automate-dhemostase-humaclot-junior-2.jpeg',
            ],
          },
          {
            id: 14,
            name: 'Semi-Automate d\'Hémostase HumaClot Quattro',
            slug: 'semi-automate-dhemostase-humaclot-quattro',
            image: '/images/Semi-Automate-dhemostase-humaclot-quattro.jpeg',
            description: 'Semi-automate d\'hémostase à 4 paramètres.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'biochimie',
        name: 'Équipements de Biochimie',
        slug: 'equipements-de-biochimies',
        products: [
          {
            id: 15,
            name: 'Automate de Biochimie HumaStar 200',
            slug: 'automate-de-biochimie-humastar-200',
            image: '/images/Automate-de-Biochimie-humastar-200.jpg',
            description: 'Automate de biochimie pour laboratoires.',
            price: 'Prix sur demande',
          },
          {
            id: 16,
            name: 'Automate de Biochimie HumaStar 300SR',
            slug: 'automate-de-biochimie-humastar-300sr',
            image: '/images/Automate-de-biochimie-humastar-300sr.jpeg',
            description: 'Automate de biochimie semi-automatisé.',
            price: 'Prix sur demande',
          },
          {
            id: 17,
            name: 'Automate de Biochimie HumaStar 600',
            slug: 'automate-de-biochimie-humastar-600',
            image: '/images/Automate-de-Biochimie-humastar-600.jpeg',
            description: 'Automate de biochimie haute capacité.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'diabetologie',
        name: 'Équipements de Diabétologie',
        slug: 'equipements-de-diabetologies',
        products: [
          {
            id: 18,
            name: 'Lecteur HbA1c HumaMeter A1C',
            slug: 'lecteur-hba1c-humameter-a1c',
            image: '/images/Lexteur-HBA1C-humameter-a1c-1.jpeg',
            description: 'Lecteur d\'hémoglobine glyquée pour le diagnostic du diabète.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'elisa',
        name: 'Équipements ELISA',
        slug: 'equipements-elisa',
        products: [
          {
            id: 19,
            name: 'Automate d\'ELISA Elisys Duo',
            slug: 'automate-delisa-elisys-duo',
            image: '/images/Automate-dELISA-elisys-duo.jpeg',
            description: 'Les grands analyseurs de la gamme sont tous équipés d\'un système de lecture des codes-barres.',
            price: 'Prix sur demande',
          },
          {
            id: 20,
            name: 'Automate d\'ELISA Elisys Quattro',
            slug: 'automate-delisa-elisys-quattro',
            image: '/images/Automate-dELISA-elisys-quattro.jpeg',
            description: 'Analyseur ELISA totalement automatisé à 4 plaques.',
            price: 'Prix sur demande',
          },
          {
            id: 21,
            name: 'Automate d\'ELISA Elisys Uno',
            slug: 'automate-delisa-elisys-uno',
            image: '/images/Automate-dELISA-elisys-uno.jpeg',
            description: 'Analyseur ELISA entièrement automatisé à une plaque.',
            price: 'Prix sur demande',
          },
          {
            id: 22,
            name: 'Laveur ELISA CombiWash',
            slug: 'laveur-elisa-combiwash',
            image: '/images/Laveur-ELISA-combiwash.jpeg',
            description: 'Laveur automatisé pour plaques ELISA.',
            price: 'Prix sur demande',
          },
          {
            id: 23,
            name: 'Lecteur ELISA HumaReader HS',
            slug: 'lecteur-elisa-humareader-hs',
            image: '/images/Lecteur-ELISA-humareader-hs.jpeg',
            description: 'Lecteur ELISA haute sensibilité.',
            price: 'Prix sur demande',
          },
          {
            id: 24,
            name: 'Lecteur ELISA HumaReader Single Plus',
            slug: 'lecteur-elisa-humareader-single-plus',
            image: '/images/Lecteur-ELISA-humareader-single-plus.jpeg',
            description: 'Lecteur ELISA monocuvre.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'microscopes',
        name: 'Microscopes',
        slug: 'microscopes',
        products: [
          {
            id: 25,
            name: 'Microscope HumaScope Advanced LED',
            slug: 'microscope-huma-scope-advanced-led',
            image: '/images/Microscope-huma-scope-advanced-led.png',
            description: 'Microscope avancé avec éclairage LED.',
            price: 'Prix sur demande',
          },
          {
            id: 26,
            name: 'Microscope HumaScope Classic LED',
            slug: 'microscope-huma-scope-classic-led',
            image: '/images/Microscope-huma-scope-classic-led.png',
            description: 'Microscope classique avec éclairage LED.',
            price: 'Prix sur demande',
          },
          {
            id: 27,
            name: 'Microscope HumaScope Fluo LED',
            slug: 'microscope-humascope-fluo-led',
            image: '/images/Microscope-humascope-fluo-led.jpg',
            description: 'Microscope à fluorescence avec éclairage LED.',
            price: 'Prix sur demande',
          },
          {
            id: 28,
            name: 'Microscope HumaScope Light LED',
            slug: 'microscope-huma-scope-light-led',
            image: '/images/Microscope-huma-scope-light-led.jpeg',
            description: 'Microscope léger et portable.',
            price: 'Prix sur demande',
          },
          {
            id: 29,
            name: 'Microscope HumaScope Premium LED',
            slug: 'microscope-humascope-premiumled',
            image: '/images/Microscope-humascope-premiumled.jpeg',
            description: 'Microscope premium haute performance.',
            price: 'Prix sur demande',
          },
          {
            id: 30,
            name: 'Microscope HumaScope Stereo',
            slug: 'microscope-humascope-stereo',
            image: '/images/Microscope-humascope-stereo.jpg',
            description: 'Microscope stéréo pour observations en 3D.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'petit-materiel',
        name: 'Petit Matériel',
        slug: 'petit-materiel',
        products: [
          {
            id: 31,
            name: 'Automate HbA1c HumaNex A1C',
            slug: 'automate-hba1c-humanex-a1c',
            image: '/images/Automate-HBA1C-humanex-a1c.jpeg',
            description: 'Automate d\'analyse d\'hémoglobine glyquée.',
            price: 'Prix sur demande',
          },
          {
            id: 32,
            name: 'Centrifugeuse HumaMX 3K',
            slug: 'centrifugeuse-humamx-3k',
            image: '/images/Centrifugeuse-Humamx-3k.jpeg',
            description: 'Centrifugeuse compacte 3000 tr/min.',
            price: 'Prix sur demande',
          },
          {
            id: 33,
            name: 'Centrifugeuse HumaX 4K',
            slug: 'centrifugeuse-humax-4k',
            image: '/images/Centrifugeuse-Humax-4k.jpeg',
            description: 'Centrifugeuse 4000 tr/min.',
            price: 'Prix sur demande',
          },
          {
            id: 34,
            name: 'Centrifugeuse HumaX 5K',
            slug: 'centrifugeuse-humax-5k',
            image: '/images/Centrifugeuse-Humax-5k.jpeg',
            description: 'Centrifugeuse 5000 tr/min.',
            price: 'Prix sur demande',
          },
          {
            id: 35,
            name: 'Centrifugeuse HumaX 14K',
            slug: 'centrifugeuse-humax-14k',
            image: '/images/Centrifugeuse-Humax-14k.jpeg',
            description: 'Centrifugeuse haute vitesse 14000 tr/min.',
            price: 'Prix sur demande',
          },
          {
            id: 36,
            name: 'Centrifugeuse HumaX Micro',
            slug: 'centrifugeuse-humax-micro',
            image: '/images/centrifugeuse-humax-micro.jpeg',
            description: 'Micro-centrifugeuse pour tubes Eppendorf.',
            price: 'Prix sur demande',
          },
          {
            id: 37,
            name: 'Centrifugeuse HumaX HCT',
            slug: 'centrifugeuse-humax-hct',
            image: '/images/Centrifugeuse-Humax-hct.jpeg',
            description: 'Centrifugeuse hématocrite.',
            price: 'Prix sur demande',
          },
          {
            id: 38,
            name: 'Embouts de Pipette Jaune',
            slug: 'embouts-de-pipette-jaune',
            image: '/images/Cone-jaune-embouts-de-pipette.jpeg',
            description: 'Embouts de pipette jaune stériles.',
            price: 'Prix sur demande',
          },
          {
            id: 39,
            name: 'Glucomètre HumaSen 2.0',
            slug: 'glucometre-humasen-2',
            image: '/images/Glucometre-humasen2.0.jpeg',
            description: 'Glucomètre portable pour mesure de glycémie.',
            price: 'Prix sur demande',
          },
        ],
      },
    ],
  },
  {
    id: 'equipements-medicaux',
    name: 'Équipements Médicaux',
    slug: 'equipements-medicaux',
    image: '/images/image_categorie-scaled.jpg',
    description: 'Avec nos équipements, nous sommes à la pointe de l\'innovation.',
    subcategories: [
      {
        id: 'gynecologie',
        name: 'Équipements de Gynécologie',
        slug: 'equipements-de-gynecologie',
        products: [
          {
            id: 40,
            name: 'SonImage HS2 - Échographe',
            slug: 'sonimage-hs2-sonimage-ultrasound',
            image: '/images/Sonimage-hs2-Sonimage-Ultrasound.jpeg',
            description: 'Le système HS2 détecte clairement les petits vaisseaux et le flux sanguin lent.',
            price: 'Prix sur demande',
          },
          {
            id: 41,
            name: 'SonImage MX1 - Échographe',
            slug: 'sonimage-mx1-sonimage-ultrasound',
            image: '/images/sonimage-mx1-sonimage-ultrasound.jpeg',
            description: 'Échographe portable haute performance.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'soins-intensifs',
        name: 'Équipements Pour Soins Intensifs',
        slug: 'equipements-pour-soins-intensifs',
        products: [
          {
            id: 42,
            name: 'AeroDR FX',
            slug: 'aerodr-fx-aero-dr',
            image: '/images/Aerodr-fx-aero-dr.jpeg',
            description: 'Nouveau portefeuille de panels avec intégration de nouveaux outils logiciels.',
            price: 'Prix sur demande',
          },
          {
            id: 43,
            name: 'AeroDR TX 3 HDS (G5)',
            slug: 'aerodr-tx-aerodr-3-hds-g5',
            image: '/images/aerodr-tx-aerodr-3-hds-g5.jpeg',
            description: 'Système de radiographie numérique portable.',
            price: 'Prix sur demande',
          },
          {
            id: 44,
            name: 'AeroDR UXE / XE',
            slug: 'aerodr-uxe-xe-aero-dr',
            image: '/images/aerodr-uxe-_-xe-aero-dr_.jpeg',
            description: 'Solutions permettant d\'économiser de l\'espace et une flexibilité maximale.',
            price: 'Prix sur demande',
          },
          {
            id: 45,
            name: 'DRYPRO 873 CE2 Laser Imager',
            slug: 'drypro-873-ce2-laser-imager',
            image: '/images/drypro-873-ce2-laser-imager.png',
            description: 'Imageur sec avec traitement thermique respectueux de l\'environnement.',
            price: 'Prix sur demande',
          },
          {
            id: 46,
            name: 'DRYPRO Sigma 2 Laser Imager',
            slug: 'drypro-sigma-2-laser-imager',
            image: '/images/drypro-sigma-2-laser-imager.jpeg',
            description: 'Facile à utiliser avec un flux de travail intuitif.',
            price: 'Prix sur demande',
          },
          {
            id: 47,
            name: 'DRYPRO Sigma Laser Imager',
            slug: 'drypro-sigma-laser-imager',
            image: '/images/drypro-sigma-laser-imager.jpeg',
            description: 'Imageur en réseau compatible DICOM.',
            price: 'Prix sur demande',
          },
          {
            id: 48,
            name: 'Générateur d\'Oxygène K-O2',
            slug: 'generateur-doxygene-k-o2',
            image: '/images/generateur-doxygene-et-systeme-de-delivrance-a-plusieurs-patients-multi-patient-oxygen-generator-delivery-system-k-o2.png',
            description: 'Solution d\'oxygène indépendante pour jusqu\'à 10 patients.',
            price: 'Prix sur demande',
          },
          {
            id: 49,
            name: 'Regius CR Sigma 2',
            slug: 'regius-cr-regius-sigma-2',
            image: '/images/Regius-cr-regius-sigma-2.jpeg',
            description: 'Radiographie informatisée ultra-compacte.',
            price: 'Prix sur demande',
          },
        ],
      },
    ],
  },
  {
    id: 'mobiliers-medicaux',
    name: 'Mobiliers Médicaux',
    slug: 'mobiliers-medicaux',
    image: '/images/consommables_de_laboratoires_new-1024x455.jpg',
    description: 'Nous représentons un large éventail de marques.',
    subcategories: [
      {
        id: 'chaises',
        name: 'Chaises',
        slug: 'chaises',
        products: [
          {
            id: 50,
            name: 'Fauteuil Inclinable ABYA-DS-R02',
            slug: 'fauteuil-inclinable-abya-ds-r02',
            image: '/images/Fauteuil-Inclinable-abya-ds-r02-scaled.jpeg',
            description: 'Fauteuil de phlébotomie inclinable avec zones de prise encastrées.',
            price: 'Prix sur demande',
          },
          {
            id: 51,
            name: 'Fauteuil Inclinable ABYA-DS-R03',
            slug: 'fauteuil-inclinable-abya-ds-r03',
            image: '/images/fauteuil-inclinable-abya-ds-r03-scaled.jpeg',
            description: 'La chaise inclinable offre confort et durabilité aux patients.',
            price: 'Prix sur demande',
            images: [
              '/images/fauteuil-inclinable-abya-ds-r03-scaled.jpeg',
              '/images/fauteuil-inclinable-abya-ds-r03-1024x954.jpeg',
              '/images/fauteuil-inclinable-abya-ds-r03-1-1024x954.jpeg',
            ],
          },
          {
            id: 52,
            name: 'Fauteuil Confortable à Perfusion ABMK-F05',
            slug: 'fauteuil-inclinable-confortable-a-perfusion-abmk-f05',
            image: '/images/fauteuil-inclinable-confortable-a-perfusion-abmk-f05-scaled.jpeg',
            description: 'Fauteuil médical offrant un confort optimal aux patients.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'chariots',
        name: 'Chariots',
        slug: 'chariots',
        products: [
          {
            id: 53,
            name: 'Assistance Assis-Debout ABMK-AT01',
            slug: 'assistance-assis-debout-abmk-at01',
            image: '/images/assistance-assis-debout-abmk-at01-scaled.jpeg',
            description: 'Chariot d\'assistance robuste en aluminium avec siège rembourré.',
            price: 'Prix sur demande',
            images: [
              '/images/assistance-assis-debout-abmk-at01-scaled.jpeg',
              '/images/assistance-assis-debout-abmk-at01-1024x954.jpeg',
              '/images/assistance-assis-debout-abmk-at01-1-1024x954.jpeg',
              '/images/assistance-assis-debout-abmk-at01_1-1024x954.jpeg',
            ],
          },
        ],
      },
      {
        id: 'divans',
        name: 'Divans',
        slug: 'divans',
        products: [
          {
            id: 54,
            name: 'Divan d\'Examen Gynécologique ABMC-C03',
            slug: 'divan-dexamen-gynecologique-abmc-c03',
            image: '/images/divan-dexamen-gynecologique-abmc-c03-scaled.jpeg',
            description: 'Divan spécialement conçu pour faciliter les examens gynécologiques.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'lits',
        name: 'Lits',
        slug: 'lits',
        products: [
          {
            id: 55,
            name: 'Lit Acier ABYA-M0-1',
            slug: 'lit-acier-abya-m0-1',
            image: '/images/lit-acier-abya-m0-1-scaled.jpeg',
            description: 'Lit fabriqué en acier laminé à froid avec revêtement électrostatique.',
            price: 'Prix sur demande',
          },
          {
            id: 56,
            name: 'Lit d\'Hôpital ABYA-M0-2',
            slug: 'lit-dhopital-abya-m0-2',
            image: '/images/lit-dhopital-abya-m0-2-1-scaled.jpeg',
            description: 'Lit médicalisé manuel, à hauteur fixe.',
            price: 'Prix sur demande',
          },
          {
            id: 57,
            name: 'Lit d\'Hôpital ABYA-M2-3',
            slug: 'lit-dhopital-abya-m2-3',
            image: '/images/Lit-dhopital-abya-m2-3-scaled.jpeg',
            description: 'Lit manuel 2 positions pour utilisation intensive.',
            price: 'Prix sur demande',
          },
          {
            id: 58,
            name: 'Lit d\'Hôpital ABYA-M3-4',
            slug: 'lit-dhopital-abya-m3-4',
            image: '/images/lit-dhopital-abya-m3-4-scaled.jpeg',
            description: 'Lit manuel alliant ergonomie et élégance.',
            price: 'Prix sur demande',
          },
          {
            id: 59,
            name: 'Lit d\'Hôpital Électrique ABYA-D2-1',
            slug: 'lit-dhopital-electrique-abya-d2-1',
            image: '/images/lit-dhopital-electrique-abya-d2-1-scaled.jpeg',
            description: 'Lit électrique avec réglages automatisés.',
            price: 'Prix sur demande',
          },
          {
            id: 60,
            name: 'Lit d\'Hôpital Électrique ABYA-D3-1',
            slug: 'lit-dhopital-electrique-abya-d3-1',
            image: '/images/lit-dhopital-electrique-abya-d3-1-scaled.jpeg',
            description: 'Lit électrique polyvalent.',
            price: 'Prix sur demande',
          },
          {
            id: 61,
            name: 'Lit d\'Hôpital Électrique ABYA-D3-3',
            slug: 'lit-dhopital-electrique-abya-d3-3',
            image: '/images/lit-dhopital-electrique-abya-d3-3-scaled.jpeg',
            description: 'Le ABYA-D3-3, lit médical polyvalent par excellence. 3 positions réglables électriquement.',
            price: 'Prix sur demande',
          },
          {
            id: 62,
            name: 'Lit d\'Hôpital Électrique ABYA-D3-4',
            slug: 'lit-dhopital-electrique-abya-d3-4',
            image: '/images/lit-dhopital-electrique-abya-d3-4-scaled.jpeg',
            description: 'Structure robuste en acier avec multiples réglages électriques.',
            price: 'Prix sur demande',
          },
          {
            id: 63,
            name: 'Lit d\'Hôpital Électrique ABYA-D5-8',
            slug: 'lit-dhopital-electrique-abya-d5-8',
            image: '/images/lit-dhopital-electrique-abya-d5-8-scaled.jpeg',
            description: 'Lit électrique haut de gamme.',
            price: 'Prix sur demande',
          },
          {
            id: 64,
            name: 'Lit d\'Hôpital Orthopédique ABYA-D5-9',
            slug: 'lit-dhopital-orthopedique-abya-d5-9',
            image: '/images/lit-dhopital-orthopedique-abya-d5-9-scaled.jpeg',
            description: 'Lit spécialisé pour services orthopédiques.',
            price: 'Prix sur demande',
          },
          {
            id: 65,
            name: 'Lit Médical Régable ABYA-D5-13',
            slug: 'lit-medical-reglable-abya-d5-13',
            image: '/images/lit-medical-reglable-abya-d5-13-scaled.jpeg',
            description: 'Lit médical avec multiples positions réglables.',
            price: 'Prix sur demande',
          },
          {
            id: 66,
            name: 'Lits d\'Hôpital Électriques ABYA-D6-1',
            slug: 'lits-dhopital-electriques-abya-d6-1',
            image: '/images/lits-dhopital-electriques-abya-d6-1-scaled.jpeg',
            description: 'Lits d\'hôpital électriques à commande multiple.',
            price: 'Prix sur demande',
          },
          {
            id: 67,
            name: 'Lit de Soins Intensifs ABYA-D6-4',
            slug: 'lit-de-soins-intensifs-abya-d6-4',
            image: '/images/lit-de-soins-intensifs-abya-d6-4-scaled.jpeg',
            description: 'Lit spécialisé pour soins intensifs.',
            price: 'Prix sur demande',
          },
          {
            id: 68,
            name: 'Lit de Soins Intensifs ABYA-D7-2',
            slug: 'lit-de-soins-intensifs-abya-d7-2',
            image: '/images/lit-de-soins-intensifs-abya-d7-2-scaled.jpeg',
            description: 'Lit de soins intensifs haut de gamme.',
            price: 'Prix sur demande',
          },
          {
            id: 69,
            name: 'Lit d\'Hôpital de Soins Intensifs ABYA-D8-1',
            slug: 'lit-dhopital-de-soins-intensifs-abya-d8-1',
            image: '/images/lit-dhopital-de-soins-intensifs-abya-d8-1-scaled.jpeg',
            description: 'Lit pour unités de soins intensifs.',
            price: 'Prix sur demande',
          },
          {
            id: 70,
            name: 'Lit d\'Hôpital de Soins Intensifs ABYA-D8-2',
            slug: 'lit-dhopital-de-soins-intensifs-abya-d8-2',
            image: '/images/lit-dhopital-de-soins-intensifs-abya-d8-2-scaled.jpeg',
            description: 'Lit de soins intensifs avec fonctionnalités avancées.',
            price: 'Prix sur demande',
          },
          {
            id: 71,
            name: 'Lit d\'Hospitalisation Mécanique ABYA-M5-2',
            slug: 'lit-dhospitalisation-mecanique-abya-m5-2',
            image: '/images/lit-dhospitalisation-mecanique-abya-m5-2-scaled.jpeg',
            description: 'Lit mécanique pour hospitalisation standard.',
            price: 'Prix sur demande',
          },
          {
            id: 72,
            name: 'Lit Manuel ABYA-M3-1',
            slug: 'lit-manuel-abya-m3-1',
            image: '/images/lit-manuel-abya-m3-1-scaled.jpeg',
            description: 'Lit manuel simple et robuste.',
            price: 'Prix sur demande',
          },
          {
            id: 73,
            name: 'Lit Médicalisé Mécanique ABYA-M1-1',
            slug: 'lit-medicalise-mecanique-abya-m1-1',
            image: '/images/lit-medicalise-mecanique-abya-m1-1-scaled.jpeg',
            description: 'Lit mécanique médicalisé.',
            price: 'Prix sur demande',
          },
          {
            id: 74,
            name: 'Lit Médicalisé Mécanique ABYA-M2-6',
            slug: 'lit-medicalise-mecanique-abya-m2-6',
            image: '/images/lit-medicalise-mecanique-abya-m2-6-scaled.jpeg',
            description: 'Lit mécanique médicalisé avec fonctionnalités supplémentaires.',
            price: 'Prix sur demande',
          },
          {
            id: 75,
            name: 'Lit de Long Séjour Électrique ABYA-DH5-3',
            slug: 'lit-de-long-sejour-electrique-abya-dh5-3',
            image: '/images/lit-dhopital-electrique-abya-d3-4-scaled.jpeg',
            description: 'Le ABYA-DH5-3, concentré de technologie avec moteur Timotion.',
            price: 'Prix sur demande',
            images: [
              '/images/lit-dhopital-electrique-abya-d3-4-scaled.jpeg',
              '/images/lit-de-long-sejour-electrique-abya-dh5-3-1024x954.jpeg',
              '/images/lit-de-long-sejour-electrique-abya-dh5-3_1-1024x954.jpeg',
              '/images/lit-de-long-sejour-electrique-abya-dh5-3-1-1024x954.jpeg',
            ],
          },
          {
            id: 76,
            name: 'Lit de Soins Intensifs ABYA-D5-3',
            slug: 'lit-de-soins-intensifs-abya-d5-3',
            image: '/images/lit-de-soins-intensifs-abya-d6-4-scaled.jpeg',
            description: 'Le ABYA-D5-3, un concentré de technologie pour les soins intensifs.',
            price: 'Prix sur demande',
          },
        ],
      },
      {
        id: 'tables',
        name: 'Tables',
        slug: 'tables',
        products: [
          {
            id: 77,
            name: 'Table d\'Accouchement ABMC-C06',
            slug: 'table-daccouchemen-abmc-c06',
            image: '/images/table-daccouchemen-abmc-c06-scaled.jpeg',
            description: 'Table d\'accouchement à 3 sections spécialement conçue pour le travail et l\'accouchement.',
            price: 'Prix sur demande',
            images: [
              '/images/table-daccouchemen-abmc-c06-scaled.jpeg',
              '/images/table-daccouchemen-abmc-c06-1024x954.jpeg',
              '/images/table-daccouchemen-abmc-c06_1-1024x954.jpeg',
              '/images/table-daccouchemen-abmc-c06-1-1024x954.jpeg',
            ],
          },
          {
            id: 78,
            name: 'Table d\'Examen Gynécologique ABMC-D19',
            slug: 'table-dexamen-gynecologique-abmc-d19',
            image: '/images/table-dexamen-gynecologique-abmc-d19-scaled.jpeg',
            description: 'Table d\'examen gynécologique spécialement conçue pour faciliter les examens.',
            price: 'Prix sur demande',
            images: [
              '/images/table-dexamen-gynecologique-abmc-d19-scaled.jpeg',
              '/images/table-dexamen-gynecologique-abmc-d19-1024x954.jpeg',
              '/images/table-dexamen-gynecologique-abmc-d19_1-1024x954.jpeg',
              '/images/table-dexamen-gynecologique-abmc-d19-1-1024x954.jpeg',
            ],
          },
        ],
      },
    ],
  },
];

// Partners
export const partners = [
  { name: 'Gradian Health Systems', logo: '/images/gradian_health_systems-300x168.jpg' },
  { name: 'Haier Medical', logo: '/images/haier_medical-e1734210507717-300x82.jpeg' },
  { name: 'Human Diagnostics Worldwide', logo: '/images/human_diagnostics_worldwide-300x300.jpg' },
  { name: 'Humeau', logo: '/images/humeau-300x84.jpg' },
  { name: 'Spectrum', logo: '/images/logo_spectrum.jpg' },
  { name: 'OCTK Biotech', logo: '/images/octk_biotech-300x80.jpg' },
  { name: 'Wondfo', logo: '/images/wondfo.jpg' },
  { name: 'Browiner', logo: '/images/browiner.jpg' },
  { name: 'ABENES (Nouveau logo)', logo: '/images/logo_abenes_new.avif' },
  { name: 'HOB Biotech', logo: '/images/logo_partenaire_hob_biotech.avif' },
];

// Institutional partners
export const institutionalPartners = [
  { name: 'ANTS Bénin', logo: '/images/ants-benin.png' },
  { name: 'CHU-MEL', logo: '/images/chu-mel.jpg' },
  { name: 'CNHU', logo: '/images/cnhu.jpg' },
  { name: 'Enabel', logo: '/images/enabel-300x110.jpg' },
  { name: 'FAO', logo: '/images/faotheunitednations-300x56.png' },
  { name: 'GDIZ', logo: '/images/gdiz-300x168.jpg' },
  { name: 'Médecins Sans Frontières', logo: '/images/medecins_sans_frontieres.png' },
  { name: 'Ministère de la Santé', logo: '/images/ministere_de_la_sante-300x85.jpg' },
  { name: 'MSH', logo: '/images/msh-300x180.jpg' },
  { name: 'OMS', logo: '/images/oms.jpg' },
  { name: 'SOBAPS', logo: '/images/sobaps_logo-300x146.webp' },
  { name: 'UAC', logo: '/images/uac.jpg' },
  { name: 'UNOPS', logo: '/images/unops-258x300.png' },
];

// Team members
export const team = [
  { name: 'Godonou Nestor ABEHO', role: 'Directeur Général', image: '/images/WhatsApp-Image-2024-12-13-at-23.54.49-1-1024x683.jpeg' },
  { name: 'Jean-Louis MAYAKI', role: 'Directeur Ajoint', image: '/images/WhatsApp-Image-2024-12-13-at-23.54.42-1024x684.jpeg' },
  { name: 'Boris José AVOCE', role: 'Directeur Technique', image: '/images/WhatsApp-Image-2024-12-13-at-23.54.51-1024x683.jpeg' },
  { name: 'Epiphane KOUTON', role: 'Directeur Affaires Financières', image: '/images/WhatsApp-Image-2024-12-13-at-23.54.50-3-1024x719.jpeg' },
  { name: 'HONFO Gérard', role: 'Chef Service Équipe Maintenance', image: '/images/autre_membre-1024x683.webp' },
  { name: 'ODJOUGBÉLÉ Toussaint', role: 'Chef Service Suivi Évaluation et Contrôle Qualité', image: '/images/membres_avec_verres-1024x683.webp' },
];

// Blog posts
export const blogPosts = [
  {
    id: 1,
    title: 'Installation d\'un automate d\'hématologie au CMS GARNISON OUIDAH',
    date: '16 mars 2025',
    slug: 'installation-automate-hematologie-cms-garnison',
    image: '/images/WhatsApp-Image-2025-03-15-at-11.23.55-1024x768.jpeg',
    excerpt: 'Découvrez l\'installation réussie d\'un automate d\'hématologie au Centre Médical de Santé GARNISON à Ouidah.',
    content: 'ABENES SARL a récemment équipé le Centre Médical de Santé GARNISON à Ouidah d\'un automate d\'hématologie de dernière génération. Cette installation fait partie de notre engagement à fournir des équipements médicaux de haute qualité aux institutions de santé du Bénin.',
    gallery: [
      '/images/WhatsApp-Image-2025-03-15-at-11.19.03.jpeg',
      '/images/WhatsApp-Image-2025-03-15-at-11.23.55-1024x768.jpeg',
      '/images/WhatsApp-Image-2025-03-15-at-11.29.55-2.jpeg',
    ],
  },
];

// Helper function to get all products flat
export function getAllProducts() {
  const products = [];
  categories.forEach(cat => {
    cat.subcategories.forEach(sub => {
      sub.products.forEach(prod => {
        products.push({ ...prod, category: cat.name, subcategory: sub.name, categorySlug: cat.slug, subcategorySlug: sub.slug });
      });
    });
  });
  return products;
}

// Helper function to get product by slug
export function getProductBySlug(slug) {
  for (const cat of categories) {
    for (const sub of cat.subcategories) {
      const product = sub.products.find(p => p.slug === slug);
      if (product) return { ...product, category: cat, subcategory: sub };
    }
  }
  return null;
}

// Helper function to get category by slug
export function getCategoryBySlug(slug) {
  return categories.find(c => c.slug === slug) || null;
}

// Helper function to get subcategory products
export function getSubcategoryProducts(categorySlug, subcategorySlug) {
  const cat = categories.find(c => c.slug === categorySlug);
  if (!cat) return [];
  const sub = cat.subcategories.find(s => s.slug === subcategorySlug);
  return sub ? sub.products : [];
}
