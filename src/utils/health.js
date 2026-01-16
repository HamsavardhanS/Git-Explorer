export const calculateHealthScore = (repo) => {
    let score = 0;
    const maxScore = 100;
    const notes = [];

    if (!repo) return { score: 0, grade: 'F', notes: [] };

    // 1. Maintenance (Max 30)
    const lastUpdate = new Date(repo.updated_at);
    const now = new Date();
    const daysSinceUpdate = (now - lastUpdate) / (1000 * 60 * 60 * 24);

    if (daysSinceUpdate < 7) {
        score += 30;
        notes.push("mainstream active");
    } else if (daysSinceUpdate < 30) {
        score += 20;
        notes.push("active this month");
    } else if (daysSinceUpdate < 90) {
        score += 10;
        notes.push("active recently");
    } else if (daysSinceUpdate > 365) {
        score -= 10;
        notes.push("dormant");
    }

    // 2. Popularity (Max 30)
    if (repo.stargazers_count > 10000) score += 30;
    else if (repo.stargazers_count > 1000) score += 20;
    else if (repo.stargazers_count > 100) score += 10;

    // 3. Community (Max 20)
    if (repo.forks_count > 1000) score += 20;
    else if (repo.forks_count > 100) score += 10;
    else if (repo.forks_count > 10) score += 5;

    // 4. Quality Signals (Max 20)
    if (repo.description && repo.description.length > 10) score += 5;
    if (repo.homepage) score += 5;
    if (repo.has_wiki) score += 5;
    if (repo.has_pages) score += 5;
    if (repo.license) score += 5; // Bonus

    // Cap score
    score = Math.min(Math.max(score, 0), 100);

    // Grading
    let grade = 'F';
    if (score >= 95) grade = 'S';
    else if (score >= 90) grade = 'A+';
    else if (score >= 80) grade = 'A';
    else if (score >= 70) grade = 'B';
    else if (score >= 60) grade = 'C';
    else if (score >= 50) grade = 'D';

    return { score, grade, notes };
};
