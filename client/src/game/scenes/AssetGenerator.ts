import Phaser from 'phaser';

export class AssetGenerator extends Phaser.Scene {
    constructor() {
        super('AssetGenerator');
    }

    create() {
        // Create a graphics object
        const graphics = this.add.graphics();

        // Draw a simple character
        graphics.fillStyle(0xffff00, 1);
        graphics.fillRect(0, 0, 16, 16); // Head
        graphics.fillStyle(0x0000ff, 1);
        graphics.fillRect(0, 16, 16, 16); // Body

        // Generate a texture from the graphics object
        graphics.generateTexture('player', 16, 32);

        // Destroy the graphics object
        graphics.destroy();

        // Start the GameWorld scene
        this.scene.start('GameWorld');
    }
}