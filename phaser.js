const config = {
    type: Phaser.AUTO,
    width: 1024,
    height: 768,
    scene: [sceneMenu, scenePlay]
};

const game = new Phaser.Game(config);

function preload() {
    // Load assets (gambar, audio, dll)
}

function create() {
    // Setup game objects
}

function update() {
    // Game loop
}