// Shared Data Module for All Dashboard Variations
// This file contains all the data and utility functions used across different dashboard designs

// --- Utilities ---
const createGlossyGradient = (ctx, colorStart, colorMid, colorEnd) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, colorStart);   // Top highlight
    gradient.addColorStop(0.4, colorMid);   // Body color
    gradient.addColorStop(1, colorEnd);     // Bottom shadow
    return gradient;
};

const getInitials = (name) => name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

const getRankBadge = (rank) => {
    if (rank === 1) return `<div class="w-6 h-6 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center text-xs font-bold border border-yellow-200 shadow-sm">1</div>`;
    if (rank === 2) return `<div class="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold border border-slate-300 shadow-sm">2</div>`;
    if (rank === 3) return `<div class="w-6 h-6 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-xs font-bold border border-orange-200 shadow-sm">3</div>`;
    return `<span class="text-slate-400 font-medium text-sm ml-2">#${rank}</span>`;
};

const getTrend = (val) => {
    const isPositive = val >= 0;
    const color = isPositive ? 'text-emerald-600' : 'text-rose-600';
    const icon = isPositive ?
        `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>` :
        `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>`;
    return `<span class="flex items-center gap-0.5 ${color} text-[10px] font-bold ml-1">${icon} ${Math.abs(val)}%</span>`;
};

// --- Executive Dashboard Data ---
const executiveData = {
    topDoctors: [
        { rank: 1, name: 'Michael Muldoon', clicks: 1130, imp: 11055, perf: 92, trend: 12 },
        { rank: 2, name: 'Rina Jain', clicks: 635, imp: 5466, perf: 85, trend: 8 },
        { rank: 3, name: 'Tal S. David', clicks: 537, imp: 10674, perf: 78, trend: -3 },
        { rank: 4, name: 'Gavin Kolodge', clicks: 496, imp: 2959, perf: 88, trend: 5 },
        { rank: 5, name: 'Pascual Dutton', clicks: 445, imp: 2500, perf: 75, trend: 2 },
        { rank: 6, name: 'Michael A. Sirota', clicks: 342, imp: 1800, perf: 82, trend: -1 },
        { rank: 7, name: 'Jerrick Robker', clicks: 330, imp: 1750, perf: 70, trend: 4 },
        { rank: 8, name: 'Daniel S. Brereton', clicks: 280, imp: 1600, perf: 65, trend: 1 },
        { rank: 9, name: 'Michael R. Lenihan', clicks: 275, imp: 1550, perf: 68, trend: 0 },
    ],
    topPages: [
        { url: '/synergysmg.com/', clicks: 14894, imp: 30050 },
        { url: '/find-a-location/', clicks: 2412, imp: 15600 },
        { url: '/low-back-pain...', clicks: 2100, imp: 21800 },
        { url: '/specialist/michael...', clicks: 1916, imp: 2100 },
        { url: '/contact-us/', clicks: 1500, imp: 5000 },
        { url: '/services/ortho...', clicks: 1200, imp: 4500 },
    ],
    topQueries: [
        { query: 'synergy orthopedics', clicks: 8579, imp: 22252 },
        { query: 'synergy orthopedics san diego', clicks: 1307, imp: 3101 },
        { query: 'synergy orthopedic specialists', clicks: 764, imp: 2223 },
        { query: 'synergy ortho', clicks: 396, imp: 1748 },
        { query: 'orthopedic surgeon near me', clicks: 350, imp: 5000 },
        { query: 'best knee doctor', clicks: 300, imp: 4200 },
    ],
    cities: [
        { name: 'San Diego', visits: 12500 },
        { name: 'La Jolla', visits: 9800 },
        { name: 'Chula Vista', visits: 8400 },
        { name: 'Oceanside', visits: 6200 },
        { name: 'Escondido', visits: 5100 },
        { name: 'Carlsbad', visits: 4300 },
        { name: 'El Cajon', visits: 3200 }
    ],
    kpis: {
        totalClicks: 52000,
        totalImpressions: 1000000,
        clickTrend: 12.5,
        impressionTrend: 5.2
    }
};

// --- Doctor Analytics Data ---
const doctorData = {
    ranks: [
        { rank: 1, name: 'Michael Muldoon', patients: 1130, rating: 4.8, revenue: '$11,055', wait: 16.7 },
        { rank: 2, name: 'Dr. Rina Jain', patients: 635, rating: 4.8, revenue: '$5,466', wait: 13.6 },
        { rank: 3, name: 'Tal S. David', patients: 537, rating: 4.5, revenue: '$10,674', wait: 43.6 },
        { rank: 4, name: 'Gavin Kolodge', patients: 496, rating: 5.1, revenue: '$2,858', wait: 61.9 },
        { rank: 5, name: 'Pascual Dutton', patients: 398, rating: 4.4, revenue: '$4,162', wait: 49.7 },
        { rank: 6, name: 'Michael A. Sirota', patients: 342, rating: 4.4, revenue: '$2,653', wait: 32.3 },
        { rank: 7, name: 'Jerrick Robker', patients: 310, rating: 4.6, revenue: '$3,200', wait: 25.4 },
    ],
    monthlyPatients: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        currentYear: [65, 59, 80, 81, 56, 55, 40, 70, 75, 88, 90, 95],
        lastYear: [45, 49, 60, 71, 46, 45, 30, 60, 55, 78, 80, 85]
    },
    weeklyEfficiency: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        patientsSeen: [45, 52, 48, 55, 40],
        avgWait: [15, 18, 12, 20, 10]
    },
    satisfaction: {
        score: 92,
        communication: 88
    }
};

// --- Common Chart Options ---
const getCommonChartOptions = () => {
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#64748b';
    Chart.defaults.scale.grid.color = '#f1f5f9';
    Chart.defaults.scale.grid.borderColor = 'transparent';

    return {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)',
                padding: 14,
                cornerRadius: 10,
                titleFont: { size: 13, weight: 600 },
                bodyFont: { size: 12 },
                displayColors: false,
                borderColor: 'rgba(255,255,255,0.1)',
                borderWidth: 1,
            }
        },
        scales: {
            y: { beginAtZero: true, ticks: { padding: 10, font: { size: 11 } } },
            x: { grid: { display: false }, ticks: { padding: 10, font: { size: 11 } } }
        },
        animation: {
            duration: 1200,
            easing: 'easeOutQuart'
        }
    };
};
