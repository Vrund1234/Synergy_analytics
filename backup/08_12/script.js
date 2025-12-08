// Mock Data & Chart Configurations

// --- Utilities ---
const createGlossyGradient = (ctx, colorStart, colorMid, colorEnd) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, 400);
    gradient.addColorStop(0, colorStart);   // Top highlight
    gradient.addColorStop(0.4, colorMid);   // Body color
    gradient.addColorStop(1, colorEnd);     // Bottom shadow
    return gradient;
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
    ]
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
    ]
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {

    // Common Chart Options
    Chart.defaults.font.family = "'Inter', sans-serif";
    Chart.defaults.color = '#64748b';
    Chart.defaults.scale.grid.color = '#f1f5f9';
    Chart.defaults.scale.grid.borderColor = 'transparent';

    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: { display: false },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.9)', // Dark Slate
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

    // --- Executive Dashboard Logic ---
    if (document.getElementById('clicksByDoctorChart')) {

        // 1. Clicks by Doctor Chart
        const ctxClicks = document.getElementById('clicksByDoctorChart').getContext('2d');
        const gradientClicks = createGlossyGradient(ctxClicks, '#6366f1', '#4f46e5', '#4338ca'); // Indigo

        new Chart(ctxClicks, {
            type: 'bar',
            data: {
                labels: executiveData.topDoctors.map(d => d.name.split(' ').pop()), // Last name only
                datasets: [{
                    label: 'Clicks',
                    data: executiveData.topDoctors.map(d => d.clicks),
                    backgroundColor: gradientClicks,
                    borderRadius: 6,
                    barPercentage: 0.6,
                    hoverBackgroundColor: '#818cf8'
                }]
            },
            options: commonOptions
        });

        // 2. Cities Chart
        const ctxCities = document.getElementById('citiesChart').getContext('2d');
        const gradientCities = createGlossyGradient(ctxCities, '#14b8a6', '#0d9488', '#0f766e'); // Teal

        new Chart(ctxCities, {
            type: 'bar',
            data: {
                labels: ['San Diego', 'La Jolla', 'Chula Vista', 'Oceanside', 'Escondido', 'Carlsbad', 'El Cajon'],
                datasets: [{
                    label: 'Visits',
                    data: [12500, 9800, 8400, 6200, 5100, 4300, 3200],
                    backgroundColor: gradientCities,
                    borderRadius: 6,
                    barPercentage: 0.6,
                    hoverBackgroundColor: '#2dd4bf'
                }]
            },
            options: commonOptions
        });

        // 3. Populate Tables
        const populateTable = (id, data, rowBuilder) => {
            const tbody = document.getElementById(id);
            if (tbody) {
                tbody.innerHTML = data.map(rowBuilder).join('');
            }
        };

        // Helper functions for visuals (duplicated for isolation or could be shared)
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

        // Top Doctors Table
        populateTable('topDoctorsTable', executiveData.topDoctors, d => {
            const initials = getInitials(d.name);
            const colors = ['bg-indigo-500', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500', 'bg-cyan-500', 'bg-violet-500'];
            const avatarColor = colors[d.name.length % colors.length];

            return `
            <tr class="group hover:bg-slate-50/80 transition-all duration-200 border-b border-slate-50 last:border-0">
                <td class="px-6 py-4 whitespace-nowrap">
                    <div class="flex items-center justify-center w-8">
                        ${getRankBadge(d.rank)}
                    </div>
                </td>
                <td class="px-6 py-4">
                    <div class="flex items-center">
                        <div class="flex-shrink-0 h-9 w-9 rounded-full ${avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-sm ring-2 ring-white">
                            ${initials}
                        </div>
                        <div class="ml-3">
                            <div class="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">${d.name}</div>
                        </div>
                    </div>
                </td>
                <td class="px-6 py-4 text-right">
                    <div class="flex flex-col items-end">
                        <span class="text-sm font-bold text-indigo-600">${d.clicks.toLocaleString()}</span>
                        ${getTrend(d.trend)}
                    </div>
                </td>
                <td class="px-6 py-4 text-right text-slate-500 font-medium">${d.imp.toLocaleString()}</td>
                <td class="px-6 py-4">
                    <div class="flex items-center gap-2">
                        <div class="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                            <div class="bg-gradient-to-r from-indigo-500 to-purple-500 h-1.5 rounded-full" style="width: ${d.perf}%"></div>
                        </div>
                        <span class="text-xs font-bold text-slate-600">${d.perf}%</span>
                    </div>
                </td>
            </tr>
        `});

        // Top Pages Table
        const maxPageClicks = Math.max(...executiveData.topPages.map(p => p.clicks));
        populateTable('topPagesTable2', executiveData.topPages, p => {
            const width = (p.clicks / maxPageClicks) * 100;
            return `
            <tr class="hover:bg-slate-50 transition-colors group">
                <td class="px-5 py-3 text-slate-600 max-w-[200px]">
                    <div class="flex items-center gap-2">
                        <div class="p-1.5 bg-indigo-50 text-indigo-500 rounded-lg group-hover:bg-indigo-100 transition-colors">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                        </div>
                        <span class="truncate font-medium text-xs" title="${p.url}">${p.url}</span>
                    </div>
                </td>
                <td class="px-5 py-3 text-right">
                    <div class="flex flex-col items-end gap-1">
                        <span class="font-bold text-slate-800 text-xs">${p.clicks.toLocaleString()}</span>
                        <div class="w-20 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div class="h-full bg-gradient-to-r from-indigo-500 to-indigo-400 rounded-full" style="width: ${width}%"></div>
                        </div>
                    </div>
                </td>
            </tr>
        `});

        // Top Queries Table
        const maxQueryClicks = Math.max(...executiveData.topQueries.map(q => q.clicks));
        populateTable('topQueriesTable', executiveData.topQueries.slice(0, 5), q => {
            const width = (q.clicks / maxQueryClicks) * 100;
            return `
            <tr class="hover:bg-slate-50 transition-colors group">
                <td class="px-5 py-3 text-slate-600">
                    <div class="flex items-center gap-2">
                        <div class="p-1.5 bg-teal-50 text-teal-500 rounded-lg group-hover:bg-teal-100 transition-colors">
                            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
                        </div>
                        <span class="font-medium text-xs bg-slate-50 px-2 py-0.5 rounded border border-slate-100">${q.query}</span>
                    </div>
                </td>
                <td class="px-5 py-3 text-right">
                    <div class="flex flex-col items-end gap-1">
                        <span class="font-bold text-slate-800 text-xs">${q.clicks.toLocaleString()}</span>
                        <div class="w-20 h-1 bg-slate-100 rounded-full overflow-hidden">
                            <div class="h-full bg-gradient-to-r from-teal-500 to-teal-400 rounded-full" style="width: ${width}%"></div>
                        </div>
                    </div>
                </td>
            </tr>
        `});
    }

    // --- Doctor Analytics Logic ---
    if (document.getElementById('patientVolumeChart')) {

        // 1. Patient Volume Chart (Line)
        const ctxPatient = document.getElementById('patientVolumeChart').getContext('2d');

        new Chart(ctxPatient, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [
                    {
                        label: 'Current Year',
                        data: [65, 59, 80, 81, 56, 55, 40, 70, 75, 88, 90, 95],
                        borderColor: '#6366f1',
                        backgroundColor: (context) => {
                            const ctx = context.chart.ctx;
                            const gradient = ctx.createLinearGradient(0, 0, 0, 300);
                            gradient.addColorStop(0, 'rgba(99, 102, 241, 0.4)');
                            gradient.addColorStop(1, 'rgba(99, 102, 241, 0.0)');
                            return gradient;
                        },
                        borderWidth: 3,
                        tension: 0.4,
                        fill: true,
                        pointRadius: 0,
                        pointHoverRadius: 6,
                        pointBackgroundColor: '#6366f1',
                        pointBorderColor: '#fff',
                        pointBorderWidth: 2
                    },
                    {
                        label: 'Last Year',
                        data: [45, 49, 60, 71, 46, 45, 30, 60, 55, 78, 80, 85],
                        borderColor: '#cbd5e1',
                        borderWidth: 2,
                        borderDash: [5, 5],
                        tension: 0.4,
                        pointRadius: 0,
                        pointHoverRadius: 4
                    }
                ]
            },
            options: {
                ...commonOptions,
                plugins: {
                    ...commonOptions.plugins,
                    legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, usePointStyle: true, font: { size: 11 } } }
                }
            }
        });

        // 2. Efficiency Trends Chart
        const ctxEff = document.getElementById('efficiencyChart').getContext('2d');
        const gradientEff = createGlossyGradient(ctxEff, '#6366f1', '#8b5cf6', '#a855f7'); // Indigo to Purple

        new Chart(ctxEff, {
            type: 'bar',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                datasets: [{
                    label: 'Patients Seen',
                    data: [45, 52, 48, 55, 40],
                    backgroundColor: gradientEff,
                    borderRadius: 6,
                    barPercentage: 0.6,
                    order: 2
                }, {
                    label: 'Avg Wait (min)',
                    data: [15, 18, 12, 20, 10],
                    borderColor: '#10b981', // Emerald
                    backgroundColor: '#10b981',
                    type: 'line',
                    tension: 0.4,
                    borderWidth: 3,
                    pointRadius: 4,
                    pointBackgroundColor: '#10b981',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointHoverRadius: 6,
                    order: 1
                }]
            },
            options: {
                ...commonOptions,
                plugins: {
                    ...commonOptions.plugins,
                    legend: { display: true, position: 'top', align: 'end', labels: { boxWidth: 10, usePointStyle: true, font: { size: 11 } } }
                },
                scales: {
                    y: { beginAtZero: true, grid: { color: '#f1f5f9' }, ticks: { padding: 10, font: { size: 11 } } },
                    x: { grid: { display: false }, ticks: { padding: 10, font: { size: 11 } } }
                }
            }
        });

        // 3. Donuts - Enhanced with Gradients
        const donutOptions = {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '78%',
            plugins: { legend: { display: false }, tooltip: { enabled: false } },
            animation: { animateScale: true, animateRotate: true }
        };

        const createDonut = (id, value, colorStart, colorEnd) => {
            const ctx = document.getElementById(id)?.getContext('2d');
            if (ctx) {
                // Gradient for the donut arc
                const gradient = ctx.createLinearGradient(0, 0, 150, 150);
                gradient.addColorStop(0, colorStart);
                gradient.addColorStop(1, colorEnd);

                // Add text in center
                const centerText = {
                    id: 'centerText',
                    beforeDraw: function (chart) {
                        var width = chart.width,
                            height = chart.height,
                            ctx = chart.ctx;

                        ctx.restore();
                        var fontSize = (height / 114).toFixed(2);
                        ctx.font = "bold " + 1.6 + "em Inter";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#1e293b";

                        var text = value + "%",
                            textX = Math.round((width - ctx.measureText(text).width) / 2),
                            textY = height / 2;

                        ctx.fillText(text, textX, textY);
                        ctx.save();
                    }
                };

                new Chart(ctx, {
                    type: 'doughnut',
                    data: {
                        labels: ['Score', 'Remaining'],
                        datasets: [{
                            data: [value, 100 - value],
                            backgroundColor: [gradient, '#f1f5f9'],
                            borderWidth: 0,
                            hoverBackgroundColor: [gradient, '#f1f5f9'],
                            hoverOffset: 4
                        }]
                    },
                    options: donutOptions,
                    plugins: [centerText]
                });
            }
        };

        createDonut('satisfactionDonut', 92, '#2dd4bf', '#0f766e'); // Teal Gradient
        createDonut('communicationDonut', 88, '#6366f1', '#4338ca'); // Indigo Gradient

        // 4. Doctor Ranks Table - Enhanced Visuals
        const tbody = document.getElementById('doctorRanksTable');
        if (tbody) {
            // Helper to get initials
            const getInitials = (name) => {
                return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
            };

            // Helper for rank badge
            const getRankBadge = (rank) => {
                if (rank === 1) return `<div class="w-6 h-6 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center text-xs font-bold border border-yellow-200 shadow-sm">1</div>`;
                if (rank === 2) return `<div class="w-6 h-6 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-bold border border-slate-300 shadow-sm">2</div>`;
                if (rank === 3) return `<div class="w-6 h-6 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center text-xs font-bold border border-orange-200 shadow-sm">3</div>`;
                return `<span class="text-slate-400 font-medium text-sm ml-2">#${rank}</span>`;
            };

            // Helper for trend
            const getTrend = (val) => {
                const isPositive = val >= 0;
                const color = isPositive ? 'text-emerald-600' : 'text-rose-600';
                const icon = isPositive ?
                    `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>` :
                    `<svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>`;
                return `<div class="flex items-center gap-0.5 ${color} text-[10px] font-bold bg-white/50 px-1.5 py-0.5 rounded-full border border-slate-100 shadow-sm">${icon} ${Math.abs(val)}%</div>`;
            };

            tbody.innerHTML = doctorData.ranks.map(d => {
                // Mock extra data for visuals
                const initials = getInitials(d.name);
                const specialty = ['Cardiology', 'Orthopedics', 'Neurology', 'General', 'Pediatrics'][Math.floor(Math.random() * 5)];
                const trend = Math.floor(Math.random() * 20) - 5; // Random trend -5 to +15
                const maxPatients = 1200; // Mock max for bar
                const patientBarWidth = (d.patients / maxPatients) * 100;

                // Color for avatar background based on name length (pseudo-random consistent color)
                const colors = ['bg-indigo-500', 'bg-rose-500', 'bg-emerald-500', 'bg-amber-500', 'bg-cyan-500', 'bg-violet-500'];
                const avatarColor = colors[d.name.length % colors.length];

                return `
                <tr class="group hover:bg-slate-50/80 transition-all duration-200 border-b border-slate-50 last:border-0">
                    <td class="px-4 py-4 whitespace-nowrap">
                        <div class="flex items-center justify-center w-8">
                            ${getRankBadge(d.rank)}
                        </div>
                    </td>
                    <td class="px-4 py-4">
                        <div class="flex items-center">
                            <div class="flex-shrink-0 h-9 w-9 rounded-full ${avatarColor} flex items-center justify-center text-white text-xs font-bold shadow-sm ring-2 ring-white">
                                ${initials}
                            </div>
                            <div class="ml-3">
                                <div class="text-sm font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">${d.name}</div>
                                <div class="text-[11px] text-slate-500 font-medium">${specialty}</div>
                            </div>
                        </div>
                    </td>
                    <td class="px-4 py-4">
                        <div class="flex flex-col items-end gap-1">
                            <span class="text-sm font-bold text-slate-700">${d.patients.toLocaleString()}</span>
                            <div class="w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                <div class="h-full bg-indigo-500 rounded-full" style="width: ${patientBarWidth}%"></div>
                            </div>
                        </div>
                    </td>
                    <td class="px-4 py-4 text-right">
                        <div class="inline-flex items-center px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-100">
                            <svg class="w-3.5 h-3.5 text-amber-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                            </svg>
                            <span class="text-xs font-bold text-slate-700">${d.rating}</span>
                        </div>
                    </td>
                    <td class="px-4 py-4 text-right">
                        <div class="flex flex-col items-end">
                            <span class="text-sm font-bold text-slate-800">${d.revenue}</span>
                            ${getTrend(trend)}
                        </div>
                    </td>
                    <td class="px-4 py-4 text-right">
                        <span class="inline-flex items-center px-2 py-1 rounded text-xs font-medium ${d.wait < 20 ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : d.wait < 40 ? 'bg-amber-50 text-amber-700 border border-amber-100' : 'bg-rose-50 text-rose-700 border border-rose-100'}">
                            ${d.wait} min
                        </span>
                    </td>
                </tr>
            `}).join('');
        }
    }
});
