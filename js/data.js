// ===== КОМАНДЫ =====
const teamsData = [
    { id: "team1", name: "QCOLD TEAM", shortName: "QC", players: ["baksyhanovvand..."], reserve: ["bomba69"], points: 1000, description: "После ухода bomba69 в BIG — один Вандан." },
    { id: "team2", name: "BRAZZERS", shortName: "BR", players: ["uxaxaxaxa", "FlixTry"], reserve: ["balchuqov_valera"], points: 1000, description: "BRAZZERS — приехали ебать валерку." },
    { id: "team3", name: "BIG", shortName: "BIG", players: ["bomba69", "abdalbek"], reserve: ["Хомяк с авт"], points: 1000, description: "bomba69 пришёл на замену Хомяка." },
    { id: "team4", name: "DEKO TEAM", shortName: "DK", players: ["Gonduras228", "Adjiare Gudju"], reserve: [], points: 1000, description: "Два стабильных игрока." },
    { id: "team5", name: "Tier 1 team", shortName: "T1", players: ["kolpoikot", "BRon4ick_(BR4)"], reserve: ["wadsf"], points: 1000, description: "Тёмная лошадка турнира (запас — wadsf)." },
    { id: "team6", name: "Team 6", shortName: "T6", players: ["maksutka_42", "AFKE"], reserve: ["RUS_ENZO", "One1daY"], points: 1000, description: "maksutka_42 + AFKE (запас — RUS_ENZO, One1daY)." }
];

// ===== ДАННЫЕ ИГРОКОВ =====
const playersData = [
    { name: 'bomba69', matches: 6, k: 104, d: 60, a: 12, kd: 1.73, adr: 97, diff: 44, rating: 1.53, you: true, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199219403813/', teamId: 'team3' },
    { name: 'Хомяк с авт', matches: 4, k: 69, d: 60, a: 17, kd: 1.15, adr: 89, diff: 9, rating: 1.18, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199523645388/', teamId: 'team3' },
    { name: 'uxaxaxaxa', matches: 6, k: 85, d: 69, a: 11, kd: 1.23, adr: 84, diff: 16, rating: 1.24, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199776073705/', teamId: 'team2' },
    { name: 'Gonduras228', matches: 6, k: 74, d: 75, a: 24, kd: 0.99, adr: 77, diff: -1, rating: 1.05, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199557288610/', teamId: 'team4' },
    { name: 'abdalbek', matches: 6, k: 86, d: 97, a: 21, kd: 0.89, adr: 84, diff: -11, rating: 0.89, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199495034345/', teamId: 'team3' },
    { name: 'wadsf', matches: 5, k: 58, d: 61, a: 14, kd: 0.95, adr: 68, diff: -3, rating: 0.90, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199773230809/', teamId: 'team5' },
    { name: 'AFKE', matches: 5, k: 33, d: 53, a: 21, kd: 0.62, adr: 61, diff: -20, rating: 0.83, you: false, avatar: '', steam: 'https://steamcommunity.com/id/geh69228/', teamId: 'team6' },
    { name: 'Adjiare Gudju', matches: 4, k: 59, d: 69, a: 17, kd: 0.86, adr: 73, diff: -10, rating: 0.96, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561198078027355/', teamId: 'team4' },
    { name: 'balchuqov_valera', matches: 2, k: 15, d: 31, a: 5, kd: 0.48, adr: 49, diff: -16, rating: 0.62, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199813046829/', teamId: 'team2' },
    { name: 'baksyhanovvand...', matches: 4, k: 25, d: 75, a: 8, kd: 0.33, adr: 41, diff: -50, rating: 0.35, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199859714337/', teamId: 'team1' },
    { name: 'andrejlybisin3', matches: 1, k: 7, d: 12, a: 1, kd: 0.58, adr: 38, diff: -5, rating: -0.61, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561199859593609/', teamId: '' },
    { name: 'RUS_ENZO', matches: 1, k: 8, d: 16, a: 2, kd: 0.50, adr: 66, diff: -8, rating: -0.58, you: false, avatar: '', steam: 'https://steamcommunity.com/profiles/76561198650384820', teamId: 'team6' },
    { name: 'One1daY', matches: 0, k: 0, d: 0, a: 0, kd: 0, adr: 0, diff: 0, rating: 0, you: false, avatar: '', steam: '', teamId: 'team6' },
    { name: 'kolpoikot', matches: 0, k: 0, d: 0, a: 0, kd: 0, adr: 0, diff: 0, rating: 0, you: false, avatar: '', steam: '', teamId: 'team5' },
    { name: 'FlixTry', matches: 0, k: 0, d: 0, a: 0, kd: 0, adr: 0, diff: 0, rating: 0, you: false, avatar: '', steam: '', teamId: 'team2' },
    { name: 'maksutka_42', matches: 0, k: 0, d: 0, a: 0, kd: 0, adr: 0, diff: 0, rating: 0, you: false, avatar: '', steam: '', teamId: 'team6' },
    { name: 'BRon4ick_(BR4)', matches: 0, k: 0, d: 0, a: 0, kd: 0, adr: 0, diff: 0, rating: 0, you: false, avatar: '', steam: '', teamId: 'team5' }
];

// ===== ИСТОРИЯ МАТЧЕЙ ИГРОКОВ =====
const playerMatchHistory = {
    'bomba69': [ { match: '#0 BO3', k: 37, d: 15, diff: 22, map: 'Ancient + Anubis' }, { match: '#1', k: 10, d: 13, diff: -3, map: 'Mirage' }, { match: '#2', k: 24, d: 4, diff: 20, map: 'Mirage' }, { match: '#3', k: 12, d: 7, diff: 5, map: 'Mirage' }, { match: '#4', k: 16, d: 12, diff: 4, map: 'Mirage' }, { match: '#5', k: 26, d: 11, diff: 15, map: 'Mirage' } ],
    'Хомяк с авт': [ { match: '#0 BO3', k: 35, d: 19, diff: 16, map: 'Ancient + Anubis' }, { match: '#1', k: 14, d: 9, diff: 5, map: 'Mirage' }, { match: '#2', k: 14, d: 15, diff: -1, map: 'Mirage' }, { match: '#5', k: 6, d: 17, diff: -11, map: 'Mirage' } ],
    'abdalbek': [ { match: '#0 BO3', k: 20, d: 30, diff: -10, map: 'Ancient + Anubis' }, { match: '#1', k: 8, d: 13, diff: -5, map: 'Mirage' }, { match: '#2', k: 16, d: 11, diff: 5, map: 'Mirage' }, { match: '#3', k: 15, d: 13, diff: 2, map: 'Mirage' }, { match: '#4', k: 16, d: 14, diff: 2, map: 'Mirage' }, { match: '#5', k: 11, d: 16, diff: -5, map: 'Mirage' } ],
    'uxaxaxaxa': [ { match: '#0 BO3', k: 34, d: 16, diff: 18, map: 'Ancient + Anubis' }, { match: '#1', k: 17, d: 5, diff: 12, map: 'Mirage' }, { match: '#2', k: 10, d: 10, diff: 0, map: 'Mirage' }, { match: '#3', k: 13, d: 9, diff: 4, map: 'Mirage' }, { match: '#4', k: 11, d: 14, diff: -3, map: 'Mirage' }, { match: '#5', k: 23, d: 7, diff: 16, map: 'Mirage' } ],
    'Gonduras228': [ { match: '#0 BO3', k: 16, d: 32, diff: -16, map: 'Ancient + Anubis' }, { match: '#1', k: 6, d: 13, diff: -7, map: 'Mirage' }, { match: '#2', k: 9, d: 9, diff: 0, map: 'Mirage' }, { match: '#3', k: 14, d: 10, diff: 4, map: 'Mirage' }, { match: '#4', k: 13, d: 14, diff: -1, map: 'Mirage' }, { match: '#5', k: 18, d: 13, diff: 5, map: 'Mirage' } ],
    'AFKE': [ { match: '#0 BO3', k: 14, d: 24, diff: -10, map: 'Ancient + Anubis' }, { match: '#1', k: 8, d: 5, diff: 3, map: 'Mirage' }, { match: '#2', k: 6, d: 15, diff: -9, map: 'Mirage' }, { match: '#5', k: 11, d: 9, diff: 2, map: 'Mirage' } ],
    'wadsf': [ { match: '#1', k: 13, d: 6, diff: 7, map: 'Mirage' }, { match: '#2', k: 10, d: 14, diff: -4, map: 'Mirage' }, { match: '#3', k: 17, d: 9, diff: 8, map: 'Mirage' }, { match: '#4', k: 11, d: 15, diff: -4, map: 'Mirage' }, { match: '#5', k: 7, d: 17, diff: -10, map: 'Mirage' } ],
    'Adjiare Gudju': [ { match: '#0 BO3', k: 24, d: 28, diff: -4, map: 'Ancient + Anubis' }, { match: '#3', k: 13, d: 15, diff: -2, map: 'Mirage (как fort[чилл])' }, { match: '#4', k: 11, d: 13, diff: -2, map: 'Mirage (как fort[чилл])' } ],
    'balchuqov_valera': [ { match: '#3', k: 6, d: 14, diff: -8, map: 'Mirage' }, { match: '#4', k: 9, d: 17, diff: -8, map: 'Mirage' } ],
    'baksyhanovvand...': [ { match: '#0 BO3', k: 14, d: 31, diff: -17, map: 'Ancient + Anubis' }, { match: '#1', k: 0, d: 13, diff: -13, map: 'Mirage' }, { match: '#2', k: 3, d: 15, diff: -12, map: 'Mirage' }, { match: '#3', k: 1, d: 14, diff: -13, map: 'Mirage' }, { match: '#4', k: 4, d: 17, diff: -13, map: 'Mirage' } ],
    'andrejlybisin3': [ { match: '#5', k: 7, d: 12, diff: -5, map: 'Mirage' } ],
    'RUS_ENZO': [ { match: '#5', k: 8, d: 16, diff: -8, map: 'Mirage' } ]
};

// ===== ДАННЫЕ МАТЧЕЙ =====
const matchData = {
    match0: {
        title: '🏆 Матч #0 — BO3', date: '30.07.2026', map: 'Ancient + Anubis', score: '2:0',
        winner: 'Team Fortress 2', loser: 'Team Magic', detail: 'BO3 · 2 карты',
        map1: { name: 'Ancient', score: '13:4', teams: { win: { name: 'Team Fortress 2', players: [ { name: 'Хомяк с авт', k: 19, d: 8, a: 2, adr: 107, diff: 49, rating: 1.45, highlight: true }, { name: 'uxaxaxaxa', k: 18, d: 8, a: 7, adr: 121, diff: 65, rating: 1.55 }, { name: 'bomba69', k: 14, d: 8, a: 3, adr: 89, diff: 34, rating: 1.30 }, { name: 'AFKE', k: 8, d: 12, a: 5, adr: 53, diff: -19, rating: 0.70 } ] }, loss: { name: 'Team Magic', players: [ { name: 'Adjiare Gudju', k: 13, d: 14, a: 2, adr: 73, diff: -14, rating: 0.85 }, { name: 'abdalbek', k: 12, d: 14, a: 3, adr: 76, diff: -15, rating: 0.80 }, { name: 'Gonduras228', k: 7, d: 16, a: 3, adr: 57, diff: -41, rating: 0.45 }, { name: 'baksyhanovvand...', k: 4, d: 15, a: 3, adr: 35, diff: -58, rating: 0.25, worst: true } ] } } },
        map2: { name: 'Anubis', score: '13:6', teams: { win: { name: 'Team Fortress 2', players: [ { name: 'bomba69', k: 23, d: 7, a: 0, adr: 104, diff: 52, rating: 1.60, highlight: true }, { name: 'Хомяк с авт', k: 16, d: 11, a: 3, adr: 95, diff: 36, rating: 1.25 }, { name: 'uxaxaxaxa', k: 16, d: 8, a: 2, adr: 85, diff: 29, rating: 1.35 }, { name: 'AFKE', k: 6, d: 12, a: 7, adr: 52, diff: -18, rating: 0.65 } ] }, loss: { name: 'Team Magic', players: [ { name: 'Adjiare Gudju', k: 11, d: 14, a: 2, adr: 58, diff: -29, rating: 0.70 }, { name: 'baksyhanovvand...', k: 10, d: 16, a: 2, adr: 62, diff: -22, rating: 0.60 }, { name: 'abdalbek', k: 8, d: 16, a: 5, adr: 63, diff: -26, rating: 0.55 }, { name: 'Gonduras228', k: 9, d: 16, a: 5, adr: 59, diff: -27, rating: 0.55, worst: true } ] } } },
        total: { teams: { win: { name: 'Team Fortress 2 — ОБЩАЯ', players: [ { name: 'bomba69', k: 37, d: 15, a: 3, adr: 97, diff: 86, rating: 1.45, highlight: true }, { name: 'uxaxaxaxa', k: 34, d: 16, a: 9, adr: 103, diff: 94, rating: 1.45 }, { name: 'Хомяк с авт', k: 35, d: 19, a: 5, adr: 101, diff: 85, rating: 1.35 }, { name: 'AFKE', k: 14, d: 24, a: 12, adr: 53, diff: -37, rating: 0.68 } ] }, loss: { name: 'Team Magic — ОБЩАЯ', players: [ { name: 'Adjiare Gudju', k: 24, d: 28, a: 4, adr: 66, diff: -43, rating: 0.78 }, { name: 'abdalbek', k: 20, d: 30, a: 8, adr: 70, diff: -41, rating: 0.68 }, { name: 'Gonduras228', k: 16, d: 32, a: 8, adr: 58, diff: -68, rating: 0.50 }, { name: 'baksyhanovvand...', k: 14, d: 31, a: 5, adr: 49, diff: -80, rating: 0.43, worst: true } ] } } }
    },
    match1: { title: 'Матч #1', date: '09.05.2026', map: 'Mirage', score: '13:1', winner: 'Team 2', loser: 'Team 1', detail: 'Карта: Mirage', teams: { win: { name: 'Team 2 — WIN', players: [ { name: 'uxaxaxaxa', k: 17, d: 5, a: 3, adr: 131, diff: 76, rating: 1.60, highlight: true }, { name: 'Хомяк с авт', k: 14, d: 9, a: 4, adr: 105, diff: 20, rating: 1.30 }, { name: 'wadsf', k: 13, d: 6, a: 2, adr: 72, diff: 7, rating: 1.20 }, { name: 'AFKE', k: 8, d: 5, a: 4, adr: 65, diff: 20, rating: 1.10 } ] }, loss: { name: 'Team 1 — LOSS', players: [ { name: 'abdalbek', k: 8, d: 13, a: 1, adr: 79, diff: -13, rating: 0.70 }, { name: 'bomba69', k: 10, d: 13, a: 0, adr: 95, diff: -1, rating: 0.90 }, { name: 'Gonduras228', k: 6, d: 13, a: 1, adr: 55, diff: -38, rating: 0.50 }, { name: 'baksyhanovvand...', k: 0, d: 13, a: 2, adr: 19, diff: -74, rating: 0.20, worst: true } ] } } },
    match2: { title: 'Матч #2', date: '09.05.2026', map: 'Mirage', score: '13:3', winner: 'Team 1', loser: 'Team 2', detail: 'Карта: Mirage', teams: { win: { name: 'Team 1 — WIN', players: [ { name: 'bomba69', k: 24, d: 4, a: 0, adr: 117, diff: 80, rating: 1.75, highlight: true }, { name: 'abdalbek', k: 16, d: 11, a: 4, adr: 112, diff: 39, rating: 1.30 }, { name: 'Gonduras228', k: 9, d: 9, a: 5, adr: 79, diff: 15, rating: 1.00 }, { name: 'uxaxaxaxa', k: 10, d: 10, a: 1, adr: 64, diff: -19, rating: 0.80 } ] }, loss: { name: 'Team 2 — LOSS', players: [ { name: 'Хомяк с авт', k: 14, d: 15, a: 2, adr: 94, diff: 11, rating: 0.95 }, { name: 'wadsf', k: 10, d: 14, a: 1, adr: 50, diff: -37, rating: 0.65 }, { name: 'AFKE', k: 6, d: 15, a: 2, adr: 65, diff: -30, rating: 0.55 }, { name: 'baksyhanovvand...', k: 3, d: 15, a: 2, adr: 28, diff: -66, rating: 0.30, worst: true } ] } } },
    match3: { title: 'Матч #3', date: '17.05.2026', map: 'Mirage', score: '13:8', winner: 'Team 1', loser: 'Team 2', detail: 'Карта: Mirage', teams: { win: { name: 'Team 1 — WIN', players: [ { name: 'bomba69', k: 12, d: 7, a: 3, adr: 89, diff: 34, rating: 1.20, highlight: true }, { name: 'Gonduras228', k: 14, d: 10, a: 3, adr: 90, diff: 21, rating: 1.15 }, { name: 'wadsf', k: 17, d: 9, a: 6, adr: 114, diff: 51, rating: 1.40 }, { name: 'uxaxaxaxa', k: 13, d: 9, a: 1, adr: 74, diff: 7, rating: 1.10 } ] }, loss: { name: 'Team 2 — LOSS', players: [ { name: 'abdalbek', k: 15, d: 13, a: 5, adr: 112, diff: 17, rating: 1.20 }, { name: 'Adjiare Gudju', k: 13, d: 15, a: 3, adr: 89, diff: -8, rating: 0.90 }, { name: 'balchuqov_valera', k: 6, d: 14, a: 2, adr: 48, diff: -39, rating: 0.50 }, { name: 'baksyhanovvand...', k: 1, d: 14, a: 1, adr: 5, diff: -82, rating: 0.15, worst: true } ] } } },
    match4: { title: 'Матч #4', date: '17.05.2026', map: 'Mirage', score: '13:3', winner: 'Team 1', loser: 'Team 2', detail: 'Карта: Mirage', teams: { win: { name: 'Team 1 — WIN', players: [ { name: 'bomba69', k: 16, d: 12, a: 3, adr: 90, diff: 31, rating: 1.25, highlight: true }, { name: 'abdalbek', k: 16, d: 14, a: 1, adr: 73, diff: 1, rating: 1.00 }, { name: 'Adjiare Gudju', k: 11, d: 13, a: 5, adr: 71, diff: 8, rating: 0.90 }, { name: 'uxaxaxaxa', k: 11, d: 14, a: 2, adr: 46, diff: -22, rating: 0.70 } ] }, loss: { name: 'Team 2 — LOSS', players: [ { name: 'Gonduras228', k: 13, d: 14, a: 7, adr: 78, diff: 5, rating: 0.95 }, { name: 'balchuqov_valera', k: 9, d: 17, a: 3, adr: 49, diff: -40, rating: 0.55 }, { name: 'wadsf', k: 11, d: 15, a: 2, adr: 49, diff: -41, rating: 0.60 }, { name: 'baksyhanovvand...', k: 4, d: 17, a: 0, adr: 18, diff: -66, rating: 0.25, worst: true } ] } } },
    match5: { title: 'Матч #5', date: '01.09.2026', map: 'Mirage', score: '13:5', winner: 'Team 1', loser: 'Team 2', detail: 'Карта: Mirage', teams: { win: { name: 'Team 1 — WIN', players: [ { name: 'bomba69', k: 26, d: 11, a: 5, adr: 153, diff: 75, rating: 1.85, highlight: true }, { name: 'uxaxaxaxa', k: 23, d: 7, a: 2, adr: 127, diff: 66, rating: 1.65 }, { name: 'Gonduras228', k: 18, d: 13, a: 6, adr: 103, diff: 24, rating: 1.35 }, { name: 'AFKE', k: 11, d: 9, a: 3, adr: 67, diff: 7, rating: 1.10 } ] }, loss: { name: 'Team 2 — LOSS', players: [ { name: 'abdalbek', k: 11, d: 16, a: 2, adr: 58, diff: -33, rating: 0.65 }, { name: 'andrejlybisin3', k: 7, d: 12, a: 1, adr: 38, diff: -38, rating: 0.55 }, { name: 'RUS_ENZO', k: 8, d: 16, a: 2, adr: 66, diff: -28, rating: 0.55 }, { name: 'wadsf', k: 7, d: 17, a: 3, adr: 55, diff: -40, rating: 0.45 }, { name: 'Хомяк с авт', k: 6, d: 17, a: 6, adr: 56, diff: -35, rating: 0.45, worst: true } ] } } },
    match6: {
        title: 'ЧФ1 — Cache', date: '02.01.2027', map: 'Cache', score: '13:9',
        winner: 'DEKO TEAM', loser: 'Team 6', detail: 'BO1 · Cache',
        teams: {
            win: { name: 'DEKO TEAM', players: [
                { name: 'Gonduras228', k: 19, d: 10, a: 1, adr: 95.5, diff: 9, rating: 1.17, highlight: true },
                { name: 'Adjiare Gudju', k: 11, d: 12, a: 1, adr: 62.5, diff: -1, rating: 0.79 }
            ]},
            loss: { name: 'Team 6', players: [
                { name: 'maksutka_42', k: 13, d: 15, a: 1, adr: 70.9, diff: -2, rating: 0.75 },
                { name: 'AFKE', k: 7, d: 15, a: 2, adr: 44.0, diff: -8, rating: 0.53, worst: true }
            ]}
        }
    },
    match7: {
        title: 'ПФ1 — BO3', date: '02.01.2027', map: 'de_anubis + de_ancient', score: '2:0',
        winner: 'DEKO TEAM', loser: 'QCOLD TEAM', detail: 'BO3 · 2 карты',
        map1: { name: 'de_anubis', score: '13:7', teams: { win: { name: 'DEKO TEAM', players: [ { name: 'Gonduras228', k: 17, d: 12, a: 3, adr: 93, diff: 5, rating: 1.30, highlight: true }, { name: 'Adjiare Gudju', k: 15, d: 8, a: 3, adr: 86, diff: 7, rating: 1.37 } ] }, loss: { name: 'QCOLD TEAM', players: [ { name: 'bomba69', k: 17, d: 14, a: 0, adr: 86, diff: 3, rating: 1.25 }, { name: 'baksyhanovvand...', k: 2, d: 19, a: 3, adr: 36, diff: -16, rating: 0.06, worst: true } ] } } },
        map2: { name: 'de_ancient', score: '13:3', teams: { win: { name: 'DEKO TEAM', players: [ { name: 'Gonduras228', k: 14, d: 6, a: 2, adr: 109, diff: 8, rating: 1.60, highlight: true }, { name: 'Adjiare Gudju', k: 10, d: 6, a: 1, adr: 61, diff: 4, rating: 1.21 } ] }, loss: { name: 'QCOLD TEAM', players: [ { name: 'bomba69', k: 7, d: 14, a: 0, adr: 72, diff: -7, rating: 0.52 }, { name: 'baksyhanovvand...', k: 4, d: 12, a: 0, adr: 25, diff: -8, rating: 0.24, worst: true } ] } } },
        total: { teams: { win: { name: 'DEKO TEAM — ОБЩАЯ', players: [ { name: 'Gonduras228', k: 31, d: 18, a: 5, adr: 101, diff: 13, rating: 1.45, highlight: true }, { name: 'Adjiare Gudju', k: 25, d: 14, a: 4, adr: 73.5, diff: 11, rating: 1.29 } ] }, loss: { name: 'QCOLD TEAM — ОБЩАЯ', players: [ { name: 'bomba69', k: 24, d: 28, a: 0, adr: 79, diff: -4, rating: 0.88 }, { name: 'baksyhanovvand...', k: 6, d: 31, a: 3, adr: 30.5, diff: -24, rating: 0.15, worst: true } ] } } }
    },
    match8: {
        title: 'ЧФ2 — de_mirage', date: '02.01.2027', map: 'de_mirage', score: '13:5',
        winner: 'BRAZZERS', loser: 'Tier 1 team', detail: 'BO1 · de_mirage',
        teams: {
            win: { name: 'BRAZZERS', players: [
                { name: 'uxaxaxaxa', k: 16, d: 6, a: 2, adr: 87.7, diff: 10, rating: 1.29, highlight: true },
                { name: 'FlixTry', k: 14, d: 11, a: 6, adr: 91.5, diff: 3, rating: 0.97 }
            ]},
            loss: { name: 'Tier 1 team', players: [
                { name: 'BRon4ick_(BR4)', k: 9, d: 15, a: 0, adr: 55.0, diff: -6, rating: 0.55 },
                { name: 'kolpoikot', k: 7, d: 16, a: 2, adr: 50.4, diff: -9, rating: 0.42, worst: true }
            ]}
        }
    },
    match9: {
        title: 'ПФ2 — BO3', date: '02.01.2027', map: 'de_mirage + de_anubis', score: '0:2',
        winner: 'BRAZZERS', loser: 'BIG', detail: 'BO3 · 2 карты',
        map1: { name: 'de_mirage', score: '9:13', teams: { win: { name: 'BRAZZERS', players: [ { name: 'uxaxaxaxa', k: 17, d: 11, a: 1, adr: 82, diff: 6, rating: 1.26, highlight: true }, { name: 'FlixTry', k: 12, d: 16, a: 4, adr: 66, diff: -4, rating: 0.84 } ] }, loss: { name: 'BIG', players: [ { name: 'bomba69', k: 17, d: 15, a: 1, adr: 85, diff: 2, rating: 1.11 }, { name: 'abdalbek', k: 10, d: 15, a: 2, adr: 45, diff: -5, rating: 0.68, worst: true } ] } } },
        map2: { name: 'de_anubis', score: '9:13', teams: { win: { name: 'BRAZZERS', players: [ { name: 'uxaxaxaxa', k: 11, d: 13, a: 4, adr: 74, diff: -2, rating: 0.86 }, { name: 'FlixTry', k: 18, d: 13, a: 1, adr: 76, diff: 5, rating: 1.20, highlight: true } ] }, loss: { name: 'BIG', players: [ { name: 'bomba69', k: 9, d: 15, a: 1, adr: 68, diff: -6, rating: 0.70 }, { name: 'abdalbek', k: 17, d: 14, a: 0, adr: 87, diff: 3, rating: 1.14 } ] } } },
        total: { teams: { win: { name: 'BRAZZERS — ОБЩАЯ', players: [ { name: 'uxaxaxaxa', k: 28, d: 24, a: 5, adr: 78, diff: 4, rating: 1.06, highlight: true }, { name: 'FlixTry', k: 30, d: 29, a: 5, adr: 71, diff: 1, rating: 1.02 } ] }, loss: { name: 'BIG — ОБЩАЯ', players: [ { name: 'bomba69', k: 26, d: 30, a: 2, adr: 76.5, diff: -4, rating: 0.90 }, { name: 'abdalbek', k: 27, d: 29, a: 2, adr: 66, diff: -2, rating: 0.91, worst: true } ] } } }
    }
};

// ===== ДОСТИЖЕНИЯ =====
function getAchievements(player) {
    const ach = [];
    if (player.kd > 1.5) ach.push({ icon: '🥇', name: 'Элитный K/D' });
    if (player.kd > 2.0) ach.push({ icon: '💎', name: 'Легендарный K/D' });
    if (player.diff > 100) ach.push({ icon: '⚡', name: 'Доминатор' });
    if (player.diff > 50 && player.diff <= 100) ach.push({ icon: '🔥', name: 'Кипящий' });
    if (player.adr > 90) ach.push({ icon: '💥', name: 'Урон-машина' });
    if (player.matches >= 4) ach.push({ icon: '🏅', name: 'Ветеран' });
    if (player.name === 'bomba69') ach.push({ icon: '⭐', name: 'MVP турнира' });
    return ach;
}

// ===== АВАТАРКИ =====
function loadAvatars() {
    const saved = localStorage.getItem('mpl_avatars');
    if (saved) { try { const avatars = JSON.parse(saved); playersData.forEach(p => { if (avatars[p.name]) p.avatar = avatars[p.name]; }); } catch(e) {} }
}
loadAvatars();
function saveAvatar(playerName, dataUrl) {
    const saved = JSON.parse(localStorage.getItem('mpl_avatars') || '{}');
    saved[playerName] = dataUrl;
    localStorage.setItem('mpl_avatars', JSON.stringify(saved));
    const player = playersData.find(p => p.name === playerName);
    if (player) player.avatar = dataUrl;
}

// ===== НОВОСТИ =====
const newsData = [
    { id: "news-1", title: "MPL KICKOFF 2027 — даты объявлены", date: "2026-12-20", author: "admin", tags: ["турнир", "анонс"], excerpt: "Первый турнир 2027 года пройдёт 2–3 января. Формат — 6 команд по 2 игрока.", fullText: `<p>Первый турнир 2027 года <b>MPL KICKOFF 2027</b> официально назначен на <b>2–3 января</b>.</p><p>Формат: 6 команд по 2 игрока, сетка Single Elimination с bye. Все матчи — онлайн.</p><p>Окончательное составление пар — <b>1 января 2027</b>.</p>`, link: "tournament.html?id=mpl-kickoff-2027" },
    { id: "news-2", title: "Новые команды: QCOLD TEAM, BRAZZERS, BIG, DEKO TEAM, Tier 1 team", date: "2026-12-22", author: "admin", tags: ["составы", "команды"], excerpt: "Обновлены составы: FlixTry в BRAZZERS, kolpoikot и BRon4ick_(BR4) в Tier 1 team, maksutka_42 и AFKE в Team 6.", fullText: `<p>Обновлены составы команд перед MPL KICKOFF 2027:</p><ul><li><b>QCOLD TEAM:</b> bomba69 + baksyhanovvand...</li><li><b>BRAZZERS:</b> uxaxaxaxa + FlixTry (запас — balchuqov_valera)</li><li><b>BIG:</b> Хомяк с авт + abdalbek</li><li><b>DEKO TEAM:</b> Gonduras228 + Adjiare Gudju</li><li><b>Tier 1 team:</b> kolpoikot + BRon4ick_(BR4) (запас — wadsf)</li><li><b>Team 6:</b> maksutka_42 + AFKE (запас — RUS_ENZO, One1daY)</li></ul>`, link: "players.html" },
    { id: "news-3", title: "ЧФ1: DEKO TEAM 13:9 Team 6 (Cache)", date: "2027-01-02", author: "admin", tags: ["результат", "турнир"], excerpt: "DEKO TEAM обыграла Team 6 на Cache 13:9 в BO1. Gonduras228 — MVP матча (19-10, ADR 95.5, Rating 1.17).", fullText: `<p><b>DEKO TEAM</b> обыграла <b>Team 6</b> на карте <b>Cache</b> со счётом <b>13:9</b> (BO1, ЧФ1).</p><p>MVP матча — <b>Gonduras228</b> (19-10, ADR 95.5, Rating 1.17).</p><p>DEKO TEAM проходит в ПФ1 и встретится с <b>QCOLD TEAM</b>.</p>`, link: "match.html?id=match6" },
    { id: "news-4", title: "ПФ1: DEKO TEAM 2:0 QCOLD TEAM (de_anubis, de_ancient)", date: "2027-01-02", author: "admin", tags: ["результат", "турнир"], excerpt: "DEKO TEAM обыграла QCOLD TEAM в BO3: de_anubis 13:7, de_ancient 13:3. Gonduras228 и Adjiare Gudju — ключевые игроки.", fullText: `<p><b>DEKO TEAM</b> обыграла <b>QCOLD TEAM</b> со счётом <b>2:0</b> (BO3, ПФ1):</p><ul><li>de_anubis: <b>13:7</b></li><li>de_ancient: <b>13:3</b></li></ul><p>DEKO TEAM выходит в Гранд-финал.</p>`, link: "match.html?id=match7" },
    { id: "news-5", title: "ЧФ2: BRAZZERS 13:5 Tier 1 team (de_mirage)", date: "2027-01-02", author: "admin", tags: ["результат", "турнир"], excerpt: "BRAZZERS разгромила Tier 1 team на de_mirage 13:5. uxaxaxaxa — MVP (16-6, ADR 87.7, Rating 1.29).", fullText: `<p><b>BRAZZERS</b> обыграла <b>Tier 1 team</b> на <b>de_mirage</b> со счётом <b>13:5</b> (BO1, ЧФ2).</p><p>MVP — <b>uxaxaxaxa</b> (16-6, ADR 87.7, Rating 1.29).</p><p>BRAZZERS проходит в ПФ2 и встретится с <b>BIG</b>.</p>`, link: "match.html?id=match8" },
    { id: "news-6", title: "ПФ2: BRAZZERS 2:0 BIG (de_mirage, de_anubis)", date: "2027-01-02", author: "admin", tags: ["результат", "турнир"], excerpt: "BRAZZERS обыграла BIG в BO3: de_mirage 13:9, de_anubis 13:9. bomba69 играл за BIG (замена Хомяка).", fullText: `<p><b>BRAZZERS</b> обыграла <b>BIG</b> со счётом <b>2:0</b> (BO3, ПФ2):</p><ul><li>de_mirage: <b>13:9</b></li><li>de_anubis: <b>13:9</b></li></ul><p>bomba69 играл за BIG на замене отсутствующего Хомяка.</p><p>BRAZZERS выходит в Гранд-финал против DEKO TEAM.</p>`, link: "match.html?id=match9" }
];
