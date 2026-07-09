/* ========================================================================= */
/* GAME / COLLISION.JS                                                      */
/* Fungsi murni untuk mengecek batas papan, dinding, dan koin/bintang.      */
/* Papan selalu berukuran 5x5 sesuai desain grid game ini.                  */
/* ========================================================================= */

const BOARD_SIZE = 5;

/** true jika koordinat berada di luar papan 5x5. */
export function isOutOfBounds(x, y) {
    return x < 0 || x > BOARD_SIZE - 1 || y < 0 || y > BOARD_SIZE - 1;
}

/** true jika sel pada koordinat tersebut adalah dinding (nilai 1). */
export function isWall(map, x, y) {
    return map[y][x] === 1;
}

/** true jika sel pada koordinat tersebut memiliki koin/bintang (nilai 2). */
export function isCollectible(map, x, y) {
    return map[y][x] === 2;
}

/** Mengambil koin di koordinat tersebut (mengubah sel menjadi 0/kosong). */
export function collectAt(map, x, y) {
    map[y][x] = 0;
}
