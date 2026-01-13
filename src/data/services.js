import {
    HomeIcon,
    BuildingOffice2Icon,
    WrenchScrewdriverIcon,
    PaintBrushIcon,
    ClipboardDocumentCheckIcon
} from '@heroicons/vue/24/outline'

export const services = [
    {
        id: 'architecture',
        title: 'Architecture',
        description: 'Conception de plans innovants alliant esthétique et fonctionnalité pour des espaces de vie uniques.',
        longDescription: `
      Notre approche architecturale repose sur une compréhension profonde de vos besoins et de l'environnement.
      Nous concevons des bâtiments qui ne sont pas seulement des structures, mais des lieux de vie qui inspirent et protègent.
      Chaque projet commence par une phase d'écoute et d'analyse pour aboutir à une création sur-mesure.
    `,
        details: [
            'Conception bioclimatique',
            'Architecture d\'intérieur',
            'Permis de construire',
            'Suivi architectural'
        ],
        icon: HomeIcon,
        image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    },
    {
        id: 'construction',
        title: 'Construction',
        description: 'Gestion complète de chantiers avec une exigence de qualité supérieure et respect des délais.',
        longDescription: `
      La construction est l'art de concrétiser une vision. Nous assurons une maitrise d'œuvre rigoureuse,
      coordonnant tous les corps d'état pour garantir une exécution parfaite.
      Qualité des matériaux, respect des normes et tenue des délais sont nos priorités absolues.
    `,
        details: [
            'Maîtrise d\'œuvre',
            'Coordination de chantier',
            'Gros œuvre et second œuvre',
            'Garantie décennale'
        ],
        icon: BuildingOffice2Icon,
        image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    },
    {
        id: 'rehabilitation',
        title: 'Réhabilitation',
        description: 'Rénovation de bâtiments anciens pour préserver leur âme tout en intégrant le confort moderne.',
        longDescription: `
      Redonner vie à l'ancien demande un savoir-faire spécifique et une sensibilité particulière.
      Nous valorisons le patrimoine existant tout en améliorant les performances énergétiques et le confort d'usage.
      Une rénovation réussie est un dialogue entre le passé et le présent.
    `,
        details: [
            'Rénovation énergétique',
            'Restauration de patrimoine',
            'Extension et surélévation',
            'Mise aux normes'
        ],
        icon: WrenchScrewdriverIcon,
        image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    },
    {
        id: 'decoration',
        title: 'Décoration d\'Intérieur',
        description: 'Création d\'ambiances raffinées et sélection de matériaux nobles pour sublimer vos espaces.',
        longDescription: `
      L'architecture d'intérieur est la touche finale qui donne son âme à un lieu.
      Nous sélectionnons avec soin mobilier, luminaires et textiles pour créer des atmosphères harmonieuses et personnalisées.
      Le luxe réside dans les détails et l'équilibre des textures.
    `,
        details: [
            'Agencement d\'espace',
            'Sélection de mobilier',
            'Design de luminaires',
            'Conseil en matériaux'
        ],
        icon: PaintBrushIcon,
        image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    },
    {
        id: 'expertise',
        title: 'Expertise Structurelle',
        description: 'Audit technique complet et diagnostics de structures pour garantir sécurité et pérennité.',
        longDescription: `
      Avant toute intervention ou pour assurer la sécurité d'un bien, une expertise technique est indispensable.
      Nos ingénieurs analysent la solidité des structures, identifient les pathologies et préconisent les solutions adaptées.
      La pérennité de votre patrimoine est notre engagement.
    `,
        details: [
            'Diagnostic structurel',
            'Audit de sécurité',
            'Étude de faisabilité',
            'Pathologie du bâtiment'
        ],
        icon: ClipboardDocumentCheckIcon,
        image: 'https://images.unsplash.com/photo-1581094794329-cd56b507d9bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    },
    {
        id: 'paysage',
        title: 'Design Paysager',
        description: 'Amenagement d\'extérieurs harmonieux en symbiose avec l\'architecture du bâtiment.',
        longDescription: `
      L'architecture ne s'arrête pas aux murs. Le jardin et les extérieurs sont le prolongement naturel de l'espace de vie.
      Nous concevons des paysages qui dialoguent avec le bâti, créant une continuité fluide entre intérieur et extérieur.
    `,
        details: [
            'Création de jardins',
            'Terrasses et piscines',
            'Éclairage extérieur',
            'Sélection végétale'
        ],
        icon: HomeIcon, // Reusing icon for simplification
        image: 'https://images.unsplash.com/photo-1558293842-c0fd3db8cd04?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
    }
]
