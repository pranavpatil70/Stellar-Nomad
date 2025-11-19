export const LevelData = [
    // Levels 1-20: Tutorial & Solar System
    { level: 1, name: "Earth Orbit", duration: 10000, spawnRate: 2000, enemySpeed: 150, enemyCount: 1 },
    { level: 2, name: "Lunar Gateway", duration: 10000, spawnRate: 1800, enemySpeed: 160, enemyCount: 1 },
    { level: 3, name: "Mars Approach", duration: 12000, spawnRate: 1600, enemySpeed: 170, enemyCount: 1 },
    { level: 4, name: "Asteroid Belt", duration: 12000, spawnRate: 1500, enemySpeed: 180, enemyCount: 2 },
    { level: 5, name: "Jupiter's Shadow", duration: 15000, spawnRate: 1400, enemySpeed: 190, enemyCount: 2, isBoss: true },
    { level: 6, name: "Saturn Rings", duration: 15000, spawnRate: 1300, enemySpeed: 200, enemyCount: 2 },
    { level: 7, name: "Uranus Drift", duration: 15000, spawnRate: 1200, enemySpeed: 210, enemyCount: 3 },
    { level: 8, name: "Neptune's Edge", duration: 18000, spawnRate: 1100, enemySpeed: 220, enemyCount: 3 },
    { level: 9, name: "Kuiper Belt", duration: 18000, spawnRate: 1000, enemySpeed: 230, enemyCount: 3 },
    { level: 10, name: "Oort Cloud Guardian", duration: 20000, spawnRate: 900, enemySpeed: 240, enemyCount: 3, isBoss: true },
];

// Helper to get data for any level (procedural fallback)
export function getLevelData(level) {
    const data = LevelData.find(d => d.level === level);
    if (data) return data;

    // Procedural generation for undefined levels
    // Every 5th level is a boss
    const isBoss = level % 5 === 0;

    return {
        level: level,
        name: isBoss ? `Sector ${level} Dreadnought` : `Deep Space Sector ${level}`,
        duration: isBoss ? 20000 : (15000 + (level * 500)),
        spawnRate: Math.max(500, 2000 - (level * 50)),
        enemySpeed: 150 + (level * 5),
        enemyCount: Math.min(5, 1 + Math.floor(level / 5)),
        isBoss: isBoss
    };
}
