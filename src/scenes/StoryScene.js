import Phaser from 'phaser';

export default class StoryScene extends Phaser.Scene {
    constructor() {
        super('StoryScene');
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        this.cameras.main.setBackgroundColor('#000000');

        for (let i = 0; i < 100; i++) {
            const x = Phaser.Math.Between(0, width);
            const y = Phaser.Math.Between(0, height);
            const alpha = Phaser.Math.FloatBetween(0.1, 1);
            this.add.rectangle(x, y, 2, 2, 0xffffff).setAlpha(alpha);
        }

        this.ship = this.add.image(width / 2, height - 100, 'player').setScale(0.1);
        this.tweens.add({
            targets: this.ship,
            y: height - 150,
            duration: 10000,
            ease: 'Linear'
        });

        const storyText = [
            "Earth is dying...",
            "Climate collapse has\nmade it uninhabitable.",
            "You are the Nomad.",
            "Searching for a\nrumored 'Second Earth'.",
            "But the path is\nblocked by hostile forces.",
            "Survive. Explore.\nFind Home."
        ];

        this.currentLine = 0;
        this.currentImage = null;

        this.textObj = this.add.text(width / 2, height / 2, storyText[0], {
            font: '24px monospace',
            fill: '#ffffff',
            align: 'center'
        }).setOrigin(0.5).setAlpha(0);

        this.showNextLine();

        const skipButton = this.add.text(width - 20, height - 20, 'SKIP >>', {
            font: '18px monospace',
            fill: '#ffffff',
            backgroundColor: '#333333',
            padding: { x: 10, y: 5 }
        }).setOrigin(1, 1).setInteractive({ useHandCursor: true });

        skipButton.on('pointerover', () => {
            skipButton.setStyle({ fill: '#00ff00' });
        });

        skipButton.on('pointerout', () => {
            skipButton.setStyle({ fill: '#ffffff' });
        });

        skipButton.on('pointerdown', () => {
            this.tweens.killAll();
            if (this.currentImage) {
                this.currentImage.destroy();
            }
            this.startGame();
        });
    }

    showNextLine() {
        const storyText = [
            "Earth is dying...",
            "Climate collapse has\nmade it uninhabitable.",
            "You are the Nomad.",
            "Searching for a\nrumored 'Second Earth'.",
            "But the path is\nblocked by hostile forces.",
            "Survive. Explore.\nFind Home."
        ];

        if (this.currentLine >= storyText.length) {
            this.startGame();
            return;
        }

        this.textObj.setText(storyText[this.currentLine]);

        if (this.currentImage) this.currentImage.destroy();

        if (this.currentLine === 0 || this.currentLine === 1) {
            this.currentImage = this.add.image(this.cameras.main.width / 2, this.cameras.main.height / 3, 'earth').setScale(0.3).setAlpha(0);
        } else if (this.currentLine === 3) {
            this.currentImage = this.add.image(this.cameras.main.width / 2, this.cameras.main.height / 3, 'second_earth').setScale(0.3).setAlpha(0);
        } else if (this.currentLine === 4) {
            this.currentImage = this.add.image(this.cameras.main.width / 2, this.cameras.main.height / 3, 'enemy_ship').setScale(0.3).setAlpha(0);
        }

        if (this.currentImage) {
            this.tweens.add({
                targets: this.currentImage,
                alpha: 1,
                duration: 1000
            });
        }

        this.tweens.add({
            targets: this.textObj,
            alpha: 1,
            duration: 1000,
            hold: 2000,
            yoyo: true,
            onComplete: () => {
                this.currentLine++;
                this.showNextLine();
            }
        });
    }

    startGame() {
        if (this.ship && this.ship.active) {
            this.tweens.add({
                targets: this.ship,
                y: -100,
                duration: 1000,
                ease: 'Power2',
                onComplete: () => {
                    this.scene.start('GameScene');
                }
            });
        } else {
            this.scene.start('GameScene');
        }
    }
}
