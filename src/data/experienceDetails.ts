export interface ExperienceDetail {
    id: string;
    category: string;
    title: string;
    subtitle: string;
    period: string;
    location: string;
    mission: string;

    workstreams: {
        code: string;
        title: string;
        description: string;
    }[];

    technologies: string[];

    validation: string[];
}

export const experienceDetails: Record<
    string,
    ExperienceDetail
> = {
    iisc: {
        id: 'iisc',

        category: 'EXPERIENCE',

        title: 'INDIAN INSTITUTE OF SCIENCE',

        subtitle:
            'Research Intern — Satellite Data Analytics & Environmental Monitoring',

        period:
            'JAN 2026 — MAY 2026',

        location:
            'BANGALORE',

        mission:
            'Supporting research on earth observation systems for large-scale monitoring.',

        workstreams: [
            {
                code: '01',
                title: 'PYTHON PIPELINES',
                description:
                    'Developing and validating Python pipelines for satellite image monitoring, including test inputs, expected outputs, and edge-case verification.',
            },

            {
                code: '02',
                title: 'DATA ANALYSIS',
                description:
                    'Performing statistical and regression-based analysis on multi-temporal satellite datasets to support environmental monitoring research.',
            },

            {
                code: '03',
                title: 'IMAGERY PROCESSING',
                description:
                    'Processing SAR, multispectral, and high-resolution imagery across CSV, JSON, and GeoTIFF formats using modular, OOP-structured Python codebases.',
            },

            {
                code: '04',
                title: 'ML VALIDATION',
                description:
                    'Training and systematically validating ML classification models through defined test scenarios and evaluation against ground-truth benchmarks.',
            },
        ],

        technologies: [
            'PYTHON',
            'SAR',
            'MULTISPECTRAL',
            'HIGH-RESOLUTION IMAGERY',
            'CSV',
            'JSON',
            'GEOTIFF',
            'MACHINE LEARNING',
        ],

        validation: [
            'TEST INPUT DEFINITION',
            'EXPECTED OUTPUT VERIFICATION',
            'EDGE-CASE TESTING',
            'TEST SCENARIO DESIGN',
            'GROUND-TRUTH BENCHMARKING',
        ],
    },
};