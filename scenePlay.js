var scenePlay = new Phaser.Class({
    Extends: Phaser.Scene,
    initialize: function(){
        Phaser.Scene.call(this, {"key": "scenePlay"});
    },
    init: function(){},
    preload: function(){
        this.load.image('chara', 'assets/images/chara.png');
        this.load.image('fg_loop_back', 'assets/images/fg_loop_back.png');
        this.load.image('fg_loop', 'assets/images/fg_loop.png');
        this.load.image('obstc', 'assets/images/obstc.png');
        this.load.image('panel_skor', 'assets/images/panel_skor.png');

        this.panel_score = this.add.image(1024/2, 60, 'panel_skor');
        this.panel_score.setDepth(10);
        this.panel_score.setOrigin(0.5);
        this.panel_score.setAlpha(0.8);

        this.label_score = this.add.text(this.panel_score.x + 25, this.panel_score.y, this.score);
    },

    create: function(){
        this.timerHalangan = 0;
        this.background = [];

        // Variabel pengganti angka
        var bg_x = 1366/2;

        // Perulangan sebanyak 2x
        for(let i = 0; i < 2; i++) {
            // Array background baru
            var bg_awal = [];
            // Membuat background dan foreground
            var BG = this.add.image(bg_x, 768/2, 'fg_loop_back');
            var FG = this.add.image(bg_x, 768/2, 'fg_loop');

            // Menambahkan custom data
            BG.setData('kecepatan', 2);
            FG.setData('kecepatan', 4);
            FG.setDepth(2);

            // Memasukkan background dan foreground ke dalam array baru
            bg_awal.push(BG);
            bg_awal.push(FG);

            // Memasukkan array background
            this.background.push(bg_awal);

            // Menambah nilai bg_x untuk perulangan selanjutnya
            bg_x += 1366;
        }
       // Menambahkan variabel global 
       this.isGameRunning = false;

       // Menambahkan sprite karakter pada game
       this.chara = this.add.image(130, 768/2, 'chara');
       this.chara = setDepth(3);

       // Membuat scale karakter menjadi 0 (tidak terlihat)
       this.chara.setScale(0);

       // Membuat objek pengganti this, karena this tidak dapat diakses dari sebuah fungsi secara langsung
       var myScene = this;

       // Animasi scale karakter menjadi terlihat 
       // Kemudian mengubah nilai this.isGameRunning menjadi true setelah animasi selesai "onComplete"
       this.tweens.add({
        delay: 250,
        targets: this.chara,
        ease: 'Back.Out',
        duration: 500,
        scaleX: 1,
        scaleY: 1,
        onComplete: function(){
            // Mengubah nilai menjadi true
            myScene.isGameRunning = true;
        }
       });

       // Menambahkan deteksi ketika pointer dilepaskan untuk menurunkan karakter ketika user melepaskan klik pada canvas game
       this.input.on('pointerup', function(pointer, currentlyOver){
        // Jika this.isGameRunning bernilai false, maka kode di bawahnya tidak akan dijalankan
        if(!this.isGameRunning) return;

        this.charaTweens = this.tweens.add({
            targets: this.chara,
            ease: 'Power1',
            duration: 750,
            y: this.chara.y + 200
        });
       }, this);
    },
    update: function(){
        if(this.isGameRunning){
            this.chara.y -= 5;

            if(this.chara.y > 690) this.chara.y = 690;

                // Mengakses array
                for(let i = 0; i < this.background.length; i++){
                    // Mengakses array di dalam array
                for(var j = 0; j < this.background[i].length; j++){
                    // Mengambil data kecepatan, lalu mengurangi nilai x sebanyak kecepatan tersebut
                    this.background[i][j].x -= this.background[i][j].getData('kecepatan');
                    // Atur ulang posisi jika posisi sudah berada di kiri canvas
                    // Karena titik posisi adalah tengah dan ukuran background adalah 1366
                    // Maka background akan tidak terlihat ketika mencapai posisi minus 1366/2
                    if(this.background[i][j].x <= - (1366/2)){
                        var diff = this.background[i][j].x + (1366/2);

                        this.background[i][j].x = 1366 + 1366/2 + diff;
                    } 
                }
            }

            // Jika this.timerHalangan adalah 0, maka buat peluru baru
            if(this.timerHalangan == 0){
                var acak_y = Math.floor(Math.random() * 680) + 60;
            var halanganBaru = this.add.image(1500, acak_y, 'obstc');
            halanganBaru.setOrigin(0.0);
            halanganBaru.setData("status_aktif", true);
            halanganBaru.setData("kecepatan", Math.floor(Math.random() * 15) + 10);
            halanganBaru.setDepth(5);

            this.halangan.push(halanganBaru);
            this.timerHalangan = Math.floor(Math.random() * 50) + 10;  

            }

            for (let i = this.halangan.length - 1; i >= 0; i--){
                this.halangan[i].x -= this.halangan[i].getData("kecepatan");
                if (this.halangan[i].x < -200){
                    this.halangan[i].destroy();
                    this.halangan.splice(i, 1);
                    break;
                }
            
        }

        this.timerHalangan--;

        for (var i = this.halangan.length - 1; i >= 0; i--){

            if (this.chara.x > this.halangan[i].x && this.chara.x < this.halangan[i].x + 50){

    }
});