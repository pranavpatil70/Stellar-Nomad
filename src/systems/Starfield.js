import Phaser from 'phaser';

export default class Starfield {
    constructor(scene) {
        this.scene = scene;
        this.stars = [];
        this.layers = [
            { speed: 0.2, count: 100, alpha: 0.3 }, // Distant stars
            { speed: 0.5, count: 50, alpha: 0.6 },  // Mid-distance stars
            { speed: 1.0, count: 20, alpha: 1.0 }   // Close stars
        ];

        this.createStars();
    }

    createStars() {
        const width = this.scene.scale.width;
        const height = this.scene.scale.height;

        this.layers.forEach(layer => {
            for (let i = 0; i < layer.count; i++) {
                const x = Phaser.Math.Between(0, width);
                const y = Phaser.Math.Between(0, height);
                const star = this.scene.add.image(x, y, 'star');
                star.setAlpha(layer.alpha);
                star.setScale(Phaser.Math.FloatBetween(0.005, 0.01)); // Scale down huge asset

                this.stars.push({
                    sprite: star,
                    speed: layer.speed
                });
            }
        });
    }

    update() {
        const height = this.scene.scale.height;

        this.stars.forEach(star => {
            star.sprite.y += star.speed;

            if (star.sprite.y > height) {
                star.sprite.y = 0;
                star.sprite.x = Phaser.Math.Between(0, this.scene.scale.width);
            }
        });
    }
}
