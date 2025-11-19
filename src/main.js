import Phaser from 'phaser';
import BootScene from './scenes/BootScene';
import PreloadScene from './scenes/PreloadScene';
import MenuScene from './scenes/MenuScene';
import GameScene from './scenes/GameScene';
import UIScene from './scenes/UIScene';
import LevelCompleteScene from './scenes/LevelCompleteScene';
import GameOverScene from './scenes/GameOverScene';
import StoryScene from './scenes/StoryScene';

const config = {
    type: Phaser.AUTO,
    width: 360, // Mobile portrait width
    height: 640, // Mobile portrait height
    backgroundColor: '#000000',
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false
        }
    },
    scene: [
        BootScene,
        PreloadScene,
        MenuScene,
        StoryScene,
        GameScene,
        UIScene,
        LevelCompleteScene,
        GameOverScene
    ]
};

const game = new Phaser.Game(config);
