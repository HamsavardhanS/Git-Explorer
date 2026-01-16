import { useState, useEffect } from 'react';

const useBookmarks = () => {
    const [bookmarks, setBookmarks] = useState(() => {
        const saved = localStorage.getItem('git_explorer_bookmarks');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('git_explorer_bookmarks', JSON.stringify(bookmarks));
    }, [bookmarks]);

    const isBookmarked = (repoId) => {
        return bookmarks.some(b => b.id === repoId);
    };

    const toggleBookmark = (repo) => {
        if (isBookmarked(repo.id)) {
            setBookmarks(prev => prev.filter(b => b.id !== repo.id));
        } else {
            // Store only necessary info to render a card
            const miniRepo = {
                id: repo.id,
                name: repo.name,
                full_name: repo.full_name,
                description: repo.description,
                stargazers_count: repo.stargazers_count,
                forks_count: repo.forks_count,
                language: repo.language,
                updated_at: repo.updated_at,
                owner: {
                    login: repo.owner.login,
                    avatar_url: repo.owner.avatar_url
                }
            };
            setBookmarks(prev => [miniRepo, ...prev]);
        }
    };

    return { bookmarks, isBookmarked, toggleBookmark };
};

export default useBookmarks;
