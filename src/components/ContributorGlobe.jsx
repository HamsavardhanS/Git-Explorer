import { useEffect, useState, useRef } from 'react';
import Globe from 'react-globe.gl';
import { getContributors, getUserDetails } from '../api/github';
import { MapPin } from 'lucide-react';

// Static mapping for common tech hubs to avoid geocoding API limits/complexity
const CITY_COORDS = {
    'san francisco': { lat: 37.7749, lng: -122.4194 },
    'sf': { lat: 37.7749, lng: -122.4194 },
    'new york': { lat: 40.7128, lng: -74.0060 },
    'nyc': { lat: 40.7128, lng: -74.0060 },
    'london': { lat: 51.5074, lng: -0.1278 },
    'paris': { lat: 48.8566, lng: 2.3522 },
    'berlin': { lat: 52.5200, lng: 13.4050 },
    'bangalore': { lat: 12.9716, lng: 77.5946 },
    'bengaluru': { lat: 12.9716, lng: 77.5946 },
    'singapore': { lat: 1.3521, lng: 103.8198 },
    'tokyo': { lat: 35.6762, lng: 139.6503 },
    'sydney': { lat: -33.8688, lng: 151.2093 },
    'toronto': { lat: 43.6510, lng: -79.3470 },
    'seattle': { lat: 47.6062, lng: -122.3321 },
    'austin': { lat: 30.2672, lng: -97.7431 },
    'lagos': { lat: 6.5244, lng: 3.3792 },
    'amsterdam': { lat: 52.3676, lng: 4.9041 },
    'beijing': { lat: 39.9042, lng: 116.4074 },
    'shanghai': { lat: 31.2304, lng: 121.4737 },
    'india': { lat: 20.5937, lng: 78.9629 },
    'usa': { lat: 37.0902, lng: -95.7129 },
    'uk': { lat: 55.3781, lng: -3.4360 },
    'germany': { lat: 51.1657, lng: 10.4515 },
    'france': { lat: 46.2276, lng: 2.2137 },
    'canada': { lat: 56.1304, lng: -106.3468 },
    'brazil': { lat: -14.2350, lng: -51.9253 }
};

const ContributorGlobe = ({ owner, repo }) => {
    const [points, setPoints] = useState([]);
    const [loading, setLoading] = useState(true);
    const globeEl = useRef();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                // Get fresh batch of contributors
                const contributors = await getContributors(owner, repo); // This uses existing API which limits to top 15

                // Fetch full details for location
                const userDetailsPromises = contributors.map(c => getUserDetails(c.login).catch(() => null));
                const users = await Promise.all(userDetailsPromises);

                const newPoints = [];

                users.forEach(user => {
                    if (user && user.location) {
                        const locLower = user.location.toLowerCase();
                        // Naive partial match for static list
                        const match = Object.keys(CITY_COORDS).find(city => locLower.includes(city));

                        if (match) {
                            const coords = CITY_COORDS[match];
                            // Add slight jitter so overlapping dots separate
                            newPoints.push({
                                lat: coords.lat + (Math.random() - 0.5) * 0.5,
                                lng: coords.lng + (Math.random() - 0.5) * 0.5,
                                size: 0.2 + (Math.random() * 0.1),
                                color: ['#f472b6', '#38bdf8', '#fbbf24', '#4ade80'][Math.floor(Math.random() * 4)],
                                name: user.login,
                                location: user.location
                            });
                        }
                    }
                });

                setPoints(newPoints);
            } catch (err) {
                console.error("Globe data error:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [owner, repo]);

    useEffect(() => {
        // Auto-rotate
        if (globeEl.current) {
            globeEl.current.controls().autoRotate = true;
            globeEl.current.controls().autoRotateSpeed = 0.5;
        }
    }, [loading]);

    if (loading) return <div className="h-[400px] flex items-center justify-center text-slate-500 animate-pulse">Mapping the world...</div>;

    if (points.length === 0) {
        return (
            <div className="h-[400px] flex flex-col items-center justify-center text-slate-500 bg-slate-900/20 rounded-xl border border-slate-800/50">
                <MapPin size={32} className="opacity-40 mb-2" />
                <p>No location data available for top contributors</p>
            </div>
        );
    }

    return (
        <div className="h-[400px] rounded-xl overflow-hidden glass-card relative">
            <div className="absolute top-4 left-4 z-10 bg-slate-900/80 px-3 py-1 rounded-full text-xs font-mono text-slate-400 border border-slate-700 pointer-events-none">
                {points.length} Contributors Mapped
            </div>
            <Globe
                ref={globeEl}
                globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
                bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
                backgroundColor="rgba(0,0,0,0)"
                pointsData={points}
                pointAltitude={0.1}
                pointColor="color"
                pointRadius="size"
                pointsMerge={false}
                pointLabel={d => `
                    <div style="background: #0f172a; padding: 8px 12px; border: 1px solid #334155; border-radius: 8px; color: white; font-family: sans-serif;">
                        <span style="font-weight: bold; color: #38bdf8;">@${d.name}</span><br/>
                        <span style="font-size: 10px; opacity: 0.8;">${d.location}</span>
                    </div>
                `}
                width={800} // Basic width, ideally use ResizeObserver
                height={400}
            />
        </div>
    );
};

export default ContributorGlobe;
