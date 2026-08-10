export type NodeType =
    | 'person'
    | 'domain'
    | 'experience'
    | 'project'
    | 'concept'
    | 'technology';

export interface ExperienceNode {
    id: string;
    label: string;
    type: NodeType;
    description?: string;
    layer2?: boolean;
}

export const nodes: ExperienceNode[] = [
    {
        id: 'sushant',
        label: 'SUSHANT SAHANI',
        type: 'person',
        description: 'Aerospace Engineer',
    },

    // Domains
    {
        id: 'aerospace',
        label: 'AEROSPACE ENGINEERING',
        type: 'domain',
    },
    {
        id: 'earth-observation',
        label: 'EARTH OBSERVATION',
        type: 'domain',
    },
    {
        id: 'ai-computation',
        label: 'AI / COMPUTATIONAL ENGINEERING',
        type: 'domain',
    },
    {
        id: 'engineering-design',
        label: 'ENGINEERING DESIGN',
        type: 'domain',
    },

    // Experiences
    {
        id: 'iisc',
        label: 'IISc',
        type: 'experience',
        description: 'Satellite Data Analytics & Environmental Monitoring',
        layer2: true,
    },
    {
        id: 'india-space-academy',
        label: 'INDIA SPACE ACADEMY',
        type: 'experience',
        description: 'GIS & Remote Sensing',
        layer2: true,
    },
    {
        id: 'speedtail',
        label: 'SPEEDTAIL RACING',
        type: 'experience',
        description: 'Formula Student — Aerodynamics',
        layer2: true,
    },

    // Projects
    {
        id: 'flutter',
        label: 'AEROELASTIC FLUTTER',
        type: 'project',
        description: 'Fixed-Wing UAV',
        layer2: true,
    },
    {
        id: 'pinns',
        label: 'PHYSICS-INFORMED NEURAL NETWORKS',
        type: 'project',
        description: 'Aerodynamics',
        layer2: true,
    },
    {
        id: 'forest-fire',
        label: 'FOREST FIRE DETECTION',
        type: 'project',
        description: 'AI/ML using UAV imagery',
        layer2: true,
    },

    // Concepts
    {
        id: 'aerodynamics',
        label: 'AERODYNAMICS',
        type: 'concept',
    },
    {
        id: 'aeroelasticity',
        label: 'AEROELASTICITY',
        type: 'concept',
    },
    {
        id: 'uav',
        label: 'UAV',
        type: 'concept',
    },
    {
        id: 'cfd',
        label: 'CFD',
        type: 'concept',
    },
    {
        id: 'fea',
        label: 'FEA',
        type: 'concept',
    },
    {
        id: 'control-systems',
        label: 'CONTROL SYSTEMS',
        type: 'concept',
    },
    {
        id: 'machine-learning',
        label: 'MACHINE LEARNING',
        type: 'concept',
    },
    {
        id: 'neural-networks',
        label: 'NEURAL NETWORKS',
        type: 'concept',
    },
    {
        id: 'remote-sensing',
        label: 'REMOTE SENSING',
        type: 'concept',
    },
    {
        id: 'satellite-imagery',
        label: 'SATELLITE IMAGERY',
        type: 'concept',
    },
    {
        id: 'environmental-monitoring',
        label: 'ENVIRONMENTAL MONITORING',
        type: 'concept',
    },
    {
        id: 'gis',
        label: 'GIS / GEOSPATIAL',
        type: 'concept',
    },

    // Technologies
    {
        id: 'python',
        label: 'PYTHON',
        type: 'technology',
    },
    {
        id: 'matlab',
        label: 'MATLAB / SIMULINK',
        type: 'technology',
    },
    {
        id: 'ansys',
        label: 'ANSYS',
        type: 'technology',
    },
    {
        id: 'solidworks',
        label: 'SOLIDWORKS',
        type: 'technology',
    },
    {
        id: 'qgis',
        label: 'QGIS',
        type: 'technology',
    },
    {
        id: 'google-earth-engine',
        label: 'GOOGLE EARTH ENGINE',
        type: 'technology',
    },
    {
        id: 'opencv',
        label: 'OPENCV',
        type: 'technology',
    },
    {
        id: 'tensorflow',
        label: 'TENSORFLOW',
        type: 'technology',
    },
    {
        id: 'numpy',
        label: 'NUMPY',
        type: 'technology',
    },
    {
        id: 'scipy',
        label: 'SCIPY',
        type: 'technology',
    },
    {
        id: 'lqr',
        label: 'LQR',
        type: 'technology',
    },
    {
        id: 'sar',
        label: 'SAR',
        type: 'technology',
    },
    {
        id: 'ndvi',
        label: 'NDVI',
        type: 'technology',
    },
];