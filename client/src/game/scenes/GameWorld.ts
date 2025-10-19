import { Scene } from 'phaser';

export class GameWorld extends Scene {
    constructor() {
        super('GameWorld');
    }

    create() {
        this.add.image(512, 384, 'player').setOrigin(0.5);
    }
}