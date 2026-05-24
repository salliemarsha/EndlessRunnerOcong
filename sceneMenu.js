var sceneMenu = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function(){
        Phaser.Scene.call(this, {"key": "sceneMenu"});
    },
    init(){},
    preload(){
        this.load.image('bg_start', 'assets/images/bg_start.png');
        this.load.image('bg_play', 'assets/images/bg_play.png');
        this.load.image('title_game', 'assets/images/title_game.png');
        this.load.image('btn_play', 'assets/images/btn_play.png');
        this.load.image('panel_skor', 'assets/images/panel_skor.png');
    },

    create(){
        // Menambahkan background ke dalam scene
        this.add.image(1024/2, 768/2, 'bg_start');

         // Menambahkan sprite tombol play ke dalam scene
        var btnPlay = this.add.image(1024/2, 768/2 + 75, 'btn_play');
        btnPlay.setInteractive();
        // Menambahkan variabel penanda apakah tombol di klik atau tidak
        var btnClicked = false;

        // Menambahkan judul game
        this.titleGame = this.add.image(1024/2, 200, 'title_game');
        this.titleGame.setDepth(10);
        // Mengurangi posisi y judul game sebanyak 384 pixel
        this.titleGame.y -= 384;

        var diz = this;

        // Menambahkan animasi judul game
        this.tweens.add({
            targets: diz.titleGame,
            ease: 'Bounce.easeOut',
            duration: 750,
            delay: 250,
            y: 200
        });

        // Mengatur scale awal btnPlay menjadi 0
        btnPlay.setScale(0);

        // Menambahkan animasi ke tombol Play
        this.tweens.add({
            targets: btnPlay,
            ease: 'Back',
            duration: 500,
            delay: 750,
            scaleX: 1,
            scaleY: 1
        });

        this.titleGame.setScale(0);

        // Animasi title
        this.tweens.add({
            targets: diz.titleGame,
            ease: 'Elastic',
            duration: 750,
            delay: 1000,
            scaleX: 1,
            scaleY: 1
        })

        this.input.on('gameobjectover', function(pointer, gameObject){
            console.log("Scene Menu | Object Over");
            if(gameObject == btnPlay) {
                btnPlay.setTint(0x616161);
            }
        }, this);
         this.input.on('gameobjectout', function(pointer, gameObject){
            console.log("Scene Menu | Object Out");
             if(gameObject == btnPlay) {
                btnPlay.setTint(0xffffff);
                btnClicked = true;
            }
        }, this);
         this.input.on('gameobjectdown', function(pointer, gameObject){
            console.log("Scene Menu | Object Click");
             if(gameObject == btnPlay) {
                btnPlay.setTint(0x616161);
                btnClicked = true;
            }
        }, this);
         this.input.on('gameobjectup', function(pointer, gameObject){
            console.log("Scene Menu | Object End Click");
             if(gameObject == btnPlay) {
                btnPlay.setTint(0xffffff);

                // Sesuaikan nama scene dengan yang sebelumnya di buat
                this.scene.start('scenePlay');
            }
        }, this);
         this.input.on('pointerup', function(pointer, gameObject){
            console.log("Scene Menu | Mouse Up");
            btnClicked = false;
        }, this);

    },
    update(){}
});