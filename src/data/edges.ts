import type { NodeType } from './nodes';

export interface ExperienceEdge {
    source: string;
    target: string;
    relationship: string;
}

export interface ExperienceNode {
    id: string;
    label: string;
    type: NodeType;
    description?: string;
    layer2?: boolean;
}

export const edges: ExperienceEdge[] = [
    // Central identity
    {
        source: 'sushant',
        target: 'aerospace',
        relationship: 'domain',
    },
    {
        source: 'sushant',
        target: 'earth-observation',
        relationship: 'domain',
    },
    {
        source: 'sushant',
        target: 'ai-computation',
        relationship: 'domain',
    },
    {
        source: 'sushant',
        target: 'engineering-design',
        relationship: 'domain',
    },

    // Aerospace
    {
        source: 'aerospace',
        target: 'aerodynamics',
        relationship: 'includes',
    },
    {
        source: 'aerospace',
        target: 'aeroelasticity',
        relationship: 'includes',
    },
    {
        source: 'aerospace',
        target: 'uav',
        relationship: 'includes',
    },
    {
        source: 'aerospace',
        target: 'cfd',
        relationship: 'includes',
    },
    {
        source: 'aerospace',
        target: 'fea',
        relationship: 'includes',
    },
    {
        source: 'aerospace',
        target: 'control-systems',
        relationship: 'includes',
    },

    // Earth observation
    {
        source: 'earth-observation',
        target: 'remote-sensing',
        relationship: 'includes',
    },
    {
        source: 'earth-observation',
        target: 'satellite-imagery',
        relationship: 'includes',
    },
    {
        source: 'earth-observation',
        target: 'environmental-monitoring',
        relationship: 'includes',
    },
    {
        source: 'earth-observation',
        target: 'gis',
        relationship: 'includes',
    },

    // AI / computation
    {
        source: 'ai-computation',
        target: 'machine-learning',
        relationship: 'includes',
    },
    {
        source: 'ai-computation',
        target: 'neural-networks',
        relationship: 'includes',
    },
    {
        source: 'ai-computation',
        target: 'python',
        relationship: 'uses',
    },

    // Engineering design
    {
        source: 'engineering-design',
        target: 'solidworks',
        relationship: 'uses',
    },
    {
        source: 'engineering-design',
        target: 'cfd',
        relationship: 'uses',
    },

    // IISc
    {
        source: 'iisc',
        target: 'earth-observation',
        relationship: 'experience',
    },
    {
        source: 'iisc',
        target: 'python',
        relationship: 'uses',
    },
    {
        source: 'iisc',
        target: 'machine-learning',
        relationship: 'uses',
    },
    {
        source: 'iisc',
        target: 'satellite-imagery',
        relationship: 'processes',
    },
    {
        source: 'iisc',
        target: 'remote-sensing',
        relationship: 'uses',
    },
    {
        source: 'iisc',
        target: 'environmental-monitoring',
        relationship: 'supports',
    },
    {
        source: 'iisc',
        target: 'sar',
        relationship: 'processes',
    },

    // India Space Academy
    {
        source: 'india-space-academy',
        target: 'remote-sensing',
        relationship: 'experience',
    },
    {
        source: 'india-space-academy',
        target: 'gis',
        relationship: 'uses',
    },
    {
        source: 'india-space-academy',
        target: 'qgis',
        relationship: 'uses',
    },
    {
        source: 'india-space-academy',
        target: 'google-earth-engine',
        relationship: 'uses',
    },
    {
        source: 'india-space-academy',
        target: 'ndvi',
        relationship: 'uses',
    },
    {
        source: 'india-space-academy',
        target: 'satellite-imagery',
        relationship: 'processes',
    },

    // SpeedTail
    {
        source: 'speedtail',
        target: 'aerodynamics',
        relationship: 'experience',
    },
    {
        source: 'speedtail',
        target: 'solidworks',
        relationship: 'uses',
    },
    {
        source: 'speedtail',
        target: 'cfd',
        relationship: 'uses',
    },
    {
        source: 'speedtail',
        target: 'engineering-design',
        relationship: 'experience',
    },
    {
        source: 'speedtail',
        target: 'fea',
        relationship: 'related',
    },

    // Flutter project
    {
        source: 'flutter',
        target: 'aeroelasticity',
        relationship: 'studies',
    },
    {
        source: 'flutter',
        target: 'uav',
        relationship: 'models',
    },
    {
        source: 'flutter',
        target: 'matlab',
        relationship: 'uses',
    },
    {
        source: 'flutter',
        target: 'lqr',
        relationship: 'uses',
    },
    {
        source: 'flutter',
        target: 'ansys',
        relationship: 'uses',
    },
    {
        source: 'flutter',
        target: 'cfd',
        relationship: 'uses',
    },

    // PINNs
    {
        source: 'pinns',
        target: 'neural-networks',
        relationship: 'uses',
    },
    {
        source: 'pinns',
        target: 'aerodynamics',
        relationship: 'models',
    },
    {
        source: 'pinns',
        target: 'python',
        relationship: 'uses',
    },
    {
        source: 'pinns',
        target: 'numpy',
        relationship: 'uses',
    },
    {
        source: 'pinns',
        target: 'scipy',
        relationship: 'uses',
    },

    // Forest fire detection
    {
        source: 'forest-fire',
        target: 'uav',
        relationship: 'uses',
    },
    {
        source: 'forest-fire',
        target: 'machine-learning',
        relationship: 'uses',
    },
    {
        source: 'forest-fire',
        target: 'opencv',
        relationship: 'uses',
    },
    {
        source: 'forest-fire',
        target: 'python',
        relationship: 'uses',
    },
];