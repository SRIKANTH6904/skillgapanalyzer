import { SKILL_RESOURCES } from '../data/learningResources';

export const SkillAlgorithms = {
    calculateSkillScore: (current, required) => {
        const gap = required - current;
        const percentage = (current / required) * 100;

        if (gap <= 0) return { status: 'proficient', gap: 0, percentage: 100 };
        if (gap <= 20) return { status: 'near', gap, percentage };
        if (gap <= 40) return { status: 'developing', gap, percentage };
        return { status: 'beginner', gap, percentage };
    },

    detectGaps: (currentSkills, requiredSkills) => {
        const gaps = [];
        let totalGap = 0;
        let skillsReady = 0;
        let totalRequired = 0;

        Object.entries(requiredSkills).forEach(([skill, required]) => {
            const current = currentSkills[skill] || 0;
            const analysis = SkillAlgorithms.calculateSkillScore(current, required);
            totalGap += analysis.gap;
            totalRequired += required;

            if (analysis.status === 'proficient') skillsReady++;

            gaps.push({
                skill, current, required,
                gap: analysis.gap,
                status: analysis.status,
                percentage: analysis.percentage,
                priority: analysis.gap > 30 ? 'high' : analysis.gap > 15 ? 'medium' : 'low'
            });
        });

        gaps.sort((a, b) => {
            const priorityOrder = { high: 1, medium: 2, low: 3 };
            if (priorityOrder[a.priority] !== priorityOrder[b.priority]) {
                return priorityOrder[a.priority] - priorityOrder[b.priority];
            }
            return b.gap - a.gap;
        });

        const readinessScore = Math.min(100, ((Object.values(currentSkills).reduce((a, b) => a + b, 0) / totalRequired) * 100));

        return { gaps, totalGap, skillsReady, totalSkills: Object.keys(requiredSkills).length, readinessScore: readinessScore.toFixed(1) };
    },

    generateRoadmap: (gaps) => {
        const roadmap = [];
        let currentWeek = 1;

        gaps.forEach((gap) => {
            if (gap.status === 'proficient') return;

            let phase, duration, resources;

            if (gap.current < 30) {
                phase = 'Foundation';
                duration = 4;
                resources = ['Online Course', 'Documentation', 'Practice Projects'];
            } else if (gap.current < 60) {
                phase = 'Intermediate';
                duration = 3;
                resources = ['Advanced Tutorials', 'Real Projects', 'Code Reviews'];
            } else {
                phase = 'Advanced';
                duration = 2;
                resources = ['Specialization Course', 'Open Source', 'Mentorship'];
            }

            roadmap.push({
                skill: gap.skill, phase, startWeek: currentWeek,
                endWeek: currentWeek + duration - 1, duration,
                priority: gap.priority, currentLevel: gap.current,
                targetLevel: gap.required, resources,
                youtubeVideos: SKILL_RESOURCES[gap.skill] || [],
                milestones: [
                    `Week ${currentWeek}: Core concepts & basics`,
                    `Week ${currentWeek + 1}: Hands-on practice`,
                    duration > 2 ? `Week ${currentWeek + 2}: Build projects` : null,
                    duration > 3 ? `Week ${currentWeek + 3}: Advanced topics` : null
                ].filter(Boolean)
            });

            currentWeek += duration;
        });

        return roadmap;
    }
};
