import Phaser from 'phaser';
import Bullet from './Bullet';

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'player');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setOrigin(0.5, 0.5);
        this.setScale(0.05); // Scale down high-res asset

        // Ship stats from Registry
        this.fireRate = scene.registry.get('fireRate') || 200;
        this.nextFire = 0;

        this.health = 3;
        this.maxHealth = 3;
        this.isInvulnerable = false;

        // Input handling
        scene.input.on('pointermove', (pointer) => {
            if (pointer.isDown) {
                this.x = pointer.x;
                this.y = pointer.y - 50; // Offset so finger doesn't cover ship
            }
        });
    }

    takeDamage() {
        if (this.isInvulnerable) return false;

        this.health--;

        // Invulnerability frame
        this.isInvulnerable = true;
        this.scene.tweens.add({
            targets: this,
            alpha: 0.5,
            duration: 100,
            yoyo: true,
            repeat: 5,
            onComplete: () => {
                this.isInvulnerable = false;
                this.alpha = 1;
            }
        });

        return this.health <= 0;
    }

    update(time, delta) {
        // Auto-fire
        if (time > this.nextFire) {
            this.fire(time);
        }
    }

    fire(time) {
        const bullet = this.scene.bullets.get();
        if (bullet) {
            bullet.fire(this.x, this.y - 20);
            this.nextFire = time + this.fireRate;
            if (this.scene.soundGenerator) {
                this.scene.soundGenerator.playShoot();
            }
        }
    }
}
