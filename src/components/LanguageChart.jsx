import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import Card from './Card';

const COLORS = ['#22d3ee', '#3b82f6', '#818cf8', '#a78bfa', '#c084fc', '#f472b6', '#fb7185'];

const LanguageChart = ({ languages }) => {
    const data = Object.entries(languages).map(([name, value]) => ({
        name,
        value
    })).sort((a, b) => b.value - a.value).slice(0, 6);

    const total = data.reduce((acc, curr) => acc + curr.value, 0);

    return (
        <Card className="p-6 h-[400px] flex flex-col relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute -left-20 -top-20 w-64 h-64 bg-purple-500/10 blur-[80px] rounded-full pointer-events-none"></div>

            <h3 className="text-lg font-semibold text-slate-100 mb-6 flex items-center gap-2 relative z-10">
                <span className="w-2 h-6 bg-purple-400 rounded-full"></span>
                Language Distribution
            </h3>

            <div className="flex-1 w-full min-h-0 relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={70}
                            outerRadius={90}
                            paddingAngle={5}
                            dataKey="value"
                            stroke="none"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                                border: '1px solid rgba(255,255,255,0.1)',
                                borderRadius: '12px',
                                color: '#f1f5f9',
                                backdropFilter: 'blur(8px)',
                                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
                            }}
                            itemStyle={{ color: '#e2e8f0' }}
                            formatter={(value) => [`${((value / total) * 100).toFixed(1)}%`, 'Percentage']}
                        />
                        <Legend
                            verticalAlign="middle"
                            align="right"
                            layout="vertical"
                            iconType="circle"
                            formatter={(value) => <span className="text-slate-400 text-sm font-medium ml-1">{value}</span>}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
};

export default LanguageChart;
