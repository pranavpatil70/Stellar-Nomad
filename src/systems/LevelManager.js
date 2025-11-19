import Phaser from 'phaser';
import { getLevelData } from '../data/LevelData';

export default class LevelManager {
    constructor(scene) {
        this.scene = scene;
        this.currentLevel = 1;
        this.levelData = null;
        this.levelTimer = 0;
        this.isLevelActive = false;
        this.bossSpawned = false;
        this.nextWaveTime = 0;
    }

    startLevel(level) {
        this.currentLevel = level;
        this.levelData = getLevelData(level);
        this.isLevelActive = true;
        this.bossSpawned = false;

        const currentTime = this.scene.time.now;
        this.levelTimer = currentTime + this.levelData.duration;
        this.nextWaveTime = currentTime + 500;

        this.scene.events.emit('levelStart', level);
        console.log(`Level ${level} started - Timer: ${this.levelTimer}, Current: ${currentTime}`);
    }

    spawnBoss() {
        this.bossSpawned = true;
        this.nextWaveTime = Infinity;
        console.log('Spawning Boss!');

        const boss = this.scene.bosses.get();
        if (boss) {
            boss.spawn(this.scene.scale.width / 2, -100);
        }
    }

    update(time, delta) {
        if (!this.isLevelActive) return;

        if (time > this.levelTimer) {
            if (this.levelData.isBoss && !this.bossSpawned) {
                this.spawnBoss();
            } else if (!this.levelData.isBoss) {
                this.completeLevel();
                return;
            }
        }

        if (time > this.nextWaveTime && (!this.levelData.isBoss || !this.bossSpawned)) {
            this.spawnWave();
            this.nextWaveTime = time + this.levelData.spawnRate;
        }
    }

    spawnWave() {
        if (!this.isLevelActive) return;

        const count = Phaser.Math.Between(1, this.levelData.enemyCount);
        for (let i = 0; i < count; i++) {
            const x = Phaser.Math.Between(50, this.scene.scale.width - 50);
            const delay = i * 200;

            this.scene.time.delayedCall(delay, () => {
                if (!this.isLevelActive) return;

                const enemy = this.scene.enemies.get();
                if (enemy) {
                    enemy.spawn(x, -50);
                    enemy.setVelocityY(this.levelData.enemySpeed);
                }
            });
        }
    }

    completeLevel() {
        if (!this.isLevelActive) return;

        this.isLevelActive = false;
        this.scene.events.emit('levelComplete', {
            level: this.currentLevel,
            name: this.levelData.name
        });
        console.log(`Level ${this.currentLevel} Complete!`);
    }
}
