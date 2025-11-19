import Phaser from 'phaser';

export default class BootScene extends Phaser.Scene {
    constructor() {
        super('BootScene');
    }

    preload() {
        // Load assets needed for the preload screen (e.g., loading bar)
    }

    create() {
        this.scene.start('PreloadScene');
    }
}
