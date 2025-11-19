import Phaser from 'phaser';

export default class LevelCompleteScene extends Phaser.Scene {
    constructor() {
        super('LevelCompleteScene');
    }

    init(data) {
        this.level = data.level;
        this.levelName = data.name || 'Unknown Sector';
        this.score = data.score;
    }

    create() {
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        this.add.text(width / 2, height / 3, 'MISSION COMPLETE', {
            font: '30px monospace',
            fill: '#00ff00'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2, `Level ${this.level}`, {
            font: '20px monospace',
            fill: '#ffffff'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2 + 25, this.levelName, {
            font: '16px monospace',
            fill: '#aaaaaa'
        }).setOrigin(0.5);

        this.add.text(width / 2, height / 2 + 50, `Score: ${this.score}`, {
            font: '20px monospace',
            fill: '#ffff00'
        }).setOrigin(0.5);

        const nextButton = this.add.text(width / 2, height * 0.8, 'NEXT MISSION', {
            font: '25px monospace',
            fill: '#ffffff',
            backgroundColor: '#333333',
            padding: { x: 10, y: 5 }
        }).setOrigin(0.5).setInteractive();

        nextButton.on('pointerdown', () => {
            this.scene.stop();
            const gameScene = this.scene.get('GameScene');
            this.scene.resume('GameScene');
            gameScene.levelManager.startLevel(this.level + 1);
        });

        const currentFireRate = this.registry.get('fireRate');
        const currency = this.registry.get('currency') || 0;
        const upgradeCost = 10;

        this.add.image(width / 2 - 40, height * 0.6, 'stardust').setScale(0.03);
        this.add.text(width / 2 - 10, height * 0.6, `${currency}`, {
            font: '20px monospace',
            fill: '#00ffff'
        }).setOrigin(0, 0.5);

        const upgradeButton = this.add.text(width / 2, height * 0.65, `Upgrade Fire Rate (${upgradeCost})`, {
            font: '18px monospace',
            fill: currency >= upgradeCost ? '#00ff00' : '#555555',
            backgroundColor: '#222222',
            padding: { x: 5, y: 5 }
        }).setOrigin(0.5).setInteractive();

        upgradeButton.on('pointerdown', () => {
            if (currency >= upgradeCost) {
                const newRate = Math.max(50, currentFireRate - 20);
                this.registry.set('fireRate', newRate);
                this.registry.set('currency', currency - upgradeCost);
                this.scene.restart({ level: this.level, name: this.levelName, score: this.score });
            }
        });
    }
}
