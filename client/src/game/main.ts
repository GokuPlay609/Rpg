import { Boot } from './scenes/Boot';
import { GameOver } from './scenes/GameOver';
import { Game as MainGame } from './scenes/Game';
import { MainMenu } from './scenes/MainMenu';
import { GameWorld } from './scenes/GameWorld';
import { AssetGenerator } from './scenes/AssetGenerator';
import { AUTO, Game } from 'phaser';
import { Preloader } from './scenes/Preloader';

//  Find out more information about the Game Config at:
//  https://docs.phaser.io/api-documentation/typedef/types-core#gameconfig
const config: Phaser.Types.Core.GameConfig = {
    type: AUTO,
    width: 1024,
    height: 768,
    parent: 'game-container',
    backgroundColor: '#028af8',
    scene: [
        Boot,
        Preloader,
        MainMenu,
        AssetGenerator,
        MainGame,
        GameWorld,
        GameOver
    ]
};

const StartGame = (parent: string) => {

    const ws = new WebSocket('ws://localhost:3000');

    ws.onopen = () => {
        console.log('Connected to WebSocket server');
        ws.send('Hello from client');
    };

    ws.onmessage = (event) => {
        console.log(`Received message: ${event.data}`);
    };

    ws.onclose = () => {
        console.log('Disconnected from WebSocket server');
    };

    return new Game({ ...config, parent });

}

export default StartGame;
