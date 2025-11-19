import Phaser from 'phaser';

export default class Boss extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'boss_ship');
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setScale(0.15); // Bigger than normal enemies
        this.setFlipY(true); // Ensure it faces down if needed

        this.health = 20;
        this.maxHealth = 20;

        // Physics
        this.setVelocityY(20); // Slow descent
        this.setImmovable(true);

        // Movement state
        this.moveTimer = 0;
        this.moveDirection = 1;
    }

    spawn(x, y) {
        this.body.reset(x, y);
        this.setActive(true);
        this.setVisible(true);
        this.health = this.maxHealth;
        this.setVelocityY(20);
    }

    takeDamage(amount) {
        this.health -= amount;

        // Flash effect
        this.setTint(0xff0000);
        this.scene.time.delayedCall(100, () => {
            this.clearTint();
        });

        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        this.setActive(false);
        this.setVisible(false);
        this.scene.events.emit('bossDefeated');

        // Big explosion
        const particles = this.scene.add.particles(this.x, this.y, 'star', {
            speed: 200,
            scale: { start: 2, end: 0 },
            blendMode: 'ADD',
            lifespan: 1000,
            quantity: 50
        });
        particles.explode();

        if (this.scene.soundGenerator) {
            this.scene.soundGenerator.playExplosion(); // Maybe a bigger sound later
        }
    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);

        // Side-to-side movement
        if (this.y > 100) { // Stop moving down at y=100
            this.setVelocityY(0);
            this.setVelocityX(50 * this.moveDirection);

            if (this.x > this.scene.scale.width - 50) {
                this.moveDirection = -1;
            } else if (this.x < 50) {
                this.moveDirection = 1;
            }
        }
    }
}
