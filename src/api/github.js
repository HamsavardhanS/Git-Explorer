const BASE_URL = "https://api.github.com";

const getHeaders = () => {
    const token = localStorage.getItem('github_token');
    const headers = {
        'Accept': 'application/vnd.github.v3+json'
    };
    if (token) {
        headers['Authorization'] = `token ${token}`;
    }
    return headers;
};

const handleResponse = async (response) => {
    if (response.status === 403 || response.status === 429) {
        throw new Error("API Limit Exceeded. Please add a Token in Settings.");
    }
    if (!response.ok) {
        const errorBody = await response.json().catch(() => ({}));
        const errorMessage = errorBody.message || response.statusText;
        throw new Error(errorMessage);
    }
    return response.json();
};

export const searchRepositories = async (query) => {
    if (!query) return { items: [] };
    // Sort by stars by default to show popular results
    const response = await fetch(`${BASE_URL}/search/repositories?q=${encodeURIComponent(query)}&sort=stars&order=desc&per_page=10`, { headers: getHeaders() });
    return handleResponse(response);
};

export const getRepository = async (owner, repo) => {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}`, { headers: getHeaders() });
    return handleResponse(response);
};

export const getLanguages = async (owner, repo) => {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/languages`, { headers: getHeaders() });
    return handleResponse(response);
};

export const getContributors = async (owner, repo) => {
    // Limit to top 15 for performance
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/contributors?per_page=15`, { headers: getHeaders() });
    return handleResponse(response);
};

export const getCommitActivity = async (owner, repo) => {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/stats/commit_activity`, { headers: getHeaders() });

    // GitHub API returns 202 Accepted if stats are being computed
    if (response.status === 202) {
        return []; // Return empty or handle gracefully in UI
    }

    return handleResponse(response);
};

export const getRepoTree = async (owner, repo, branch = "main") => {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/git/trees/${branch}?recursive=1`, { headers: getHeaders() });
    return handleResponse(response);
};

export const getReadme = async (owner, repo) => {
    // requesting application/vnd.github.raw to get raw markdown
    const headers = getHeaders();
    headers['Accept'] = 'application/vnd.github.raw';
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/readme`, { headers });
    // For raw fetch, handleResponse expects json but this is text.
    if (!response.ok) throw new Error("No README found");
    return response.text();
};

export const getFileContent = async (owner, repo, path) => {
    const headers = getHeaders();
    headers['Accept'] = 'application/vnd.github.raw';
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/contents/${path}`, { headers });
    if (!response.ok) throw new Error("Could not fetch file content");
    return response.text();
};

export const getUserDetails = async (username) => {
    const response = await fetch(`${BASE_URL}/users/${username}`, { headers: getHeaders() });
    return handleResponse(response);
};

export const getUserRepos = async (username) => {
    const response = await fetch(`${BASE_URL}/users/${username}/repos?sort=updated&per_page=10`, { headers: getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch user repositories');
    return response.json();
};

export const getIssues = async (owner, repo) => {
    const response = await fetch(`${BASE_URL}/repos/${owner}/${repo}/issues?state=all&per_page=100`, { headers: getHeaders() });
    if (!response.ok) throw new Error('Failed to fetch issues');
    return response.json();
};
