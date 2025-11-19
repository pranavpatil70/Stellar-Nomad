import Phaser from 'phaser';
import Player from '../entities/Player';
import Bullet from '../entities/Bullet';
import Enemy from '../entities/Enemy';
import Boss from '../entities/Boss';
import Starfield from '../systems/Starfield';
import LevelManager from '../systems/LevelManager';
import Stardust from '../entities/Stardust';
import SoundGenerator from '../systems/SoundGenerator';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    init(data) {
        this.startLevel = data.level || 1;
    }

    create() {
        // Audio
        this.soundGenerator = new SoundGenerator(this);

        // Launch UI (Restart it to ensure fresh event listeners)
        this.scene.stop('UIScene');
        this.scene.launch('UIScene');

        // Background
        this.cameras.main.setBackgroundColor('#000000');
        this.starfield = new Starfield(this);

        // Groups
        this.bullets = this.physics.add.group({
            classType: Bullet,
            runChildUpdate: true
        });

        this.enemies = this.physics.add.group({
            classType: Enemy,
            runChildUpdate: true
        });

        this.bosses = this.physics.add.group({
            classType: Boss,
            runChildUpdate: true
        });

        this.stardusts = this.physics.add.group({
            classType: Stardust,
            runChildUpdate: true
        });

        // Player
        this.player = new Player(this, this.scale.width / 2, this.scale.height - 100);

        // Level Manager
        this.levelManager = new LevelManager(this);
        this.levelManager.startLevel(this.startLevel);

        // Listen for level completion
        this.events.on('levelComplete', (data) => {
            this.scene.pause();
            this.scene.launch('LevelCompleteScene', { level: data.level, name: data.name, score: this.score });
        });

        this.events.on('bossDefeated', () => {
            this.levelManager.completeLevel();
        });

        // Collision
        this.physics.add.overlap(this.bullets, this.enemies, this.onBulletHitEnemy, null, this);
        this.physics.add.overlap(this.player, this.enemies, this.onPlayerHitEnemy, null, this);
        this.physics.add.overlap(this.bullets, this.bosses, this.onBulletHitBoss, null, this);
        this.physics.add.overlap(this.player, this.bosses, this.onPlayerHitBoss, null, this);
        this.physics.add.overlap(this.player, this.stardusts, this.onPlayerCollectStardust, null, this);

        // Score & Currency
        this.score = 0;
        this.currency = this.registry.get('currency') || 0;
        this.events.emit('updateScore', this.score);
        this.events.emit('updateCurrency', this.currency);
        this.events.emit('updateHealth', this.player.health);
    }

    update(time, delta) {
        this.player.update(time, delta);
        this.starfield.update();
        this.levelManager.update(time, delta);
    }

    onBulletHitEnemy(bullet, enemy) {
        bullet.setActive(false);
        bullet.setVisible(false);

        enemy.setActive(false);
        enemy.setVisible(false);

        // Explosion effect - reduced brightness
        const particles = this.add.particles(enemy.x, enemy.y, 'star', {
            speed: 80,
            scale: { start: 0.4, end: 0 },
            alpha: { start: 0.6, end: 0 },
            blendMode: 'NORMAL',
            lifespan: 400
        });
        particles.explode(6);
        this.soundGenerator.playExplosion();

        // Spawn Stardust (50% chance)
        if (Phaser.Math.Between(0, 100) < 50) {
            const dust = this.stardusts.get();
            if (dust) {
                dust.spawn(enemy.x, enemy.y);
            }
        }

        this.score += 10;
        this.events.emit('updateScore', this.score);
    }

    onPlayerHitEnemy(player, enemy) {
        enemy.setActive(false);
        enemy.setVisible(false);

        // Visual Juice
        this.cameras.main.shake(200, 0.01);
        this.cameras.main.flash(200, 255, 0, 0);

        console.log('Player hit!');

        const isDead = this.player.takeDamage();
        this.events.emit('updateHealth', this.player.health);

        if (isDead) {
            // Game Over logic
            this.physics.pause();
            this.player.setTint(0xff0000);
            this.time.delayedCall(1000, () => {
                this.scene.stop('UIScene');
                this.scene.start('GameOverScene', { score: this.score });
            });
        }
    }

    onBulletHitBoss(bullet, boss) {
        bullet.setActive(false);
        bullet.setVisible(false);

        const damage = this.registry.get('damage') || 1;
        boss.takeDamage(damage);

        // Small explosion on hit
        const particles = this.add.particles(bullet.x, bullet.y, 'star', {
            speed: 50,
            scale: { start: 0.5, end: 0 },
            blendMode: 'ADD',
            lifespan: 200
        });
        particles.explode(5);
    }

    onPlayerHitBoss(player, boss) {
        this.onPlayerHitEnemy(player, boss); // Same logic as hitting an enemy
    }

    onPlayerCollectStardust(player, dust) {
        dust.setActive(false);
        dust.setVisible(false);

        this.currency += 1;
        this.registry.set('currency', this.currency);
        this.events.emit('updateCurrency', this.currency);
        this.soundGenerator.playCollect();

        // Visual feedback
        this.tweens.add({
            targets: player,
            alpha: 0.5,
            duration: 50,
            yoyo: true
        });
    }
}
