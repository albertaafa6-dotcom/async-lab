/**
 * main.js — Async Flow Exercises
 * Mendemonstrasikan: Synchronous, setTimeout, Promise, Async/Await
 * Setiap langkah di-log ke console agar bisa dilihat di DevTools
 */

// ============================================================
// LANGKAH 1: Eksekusi Sinkron Dasar
// ============================================================

console.group("=== Step 1: Sinkron ===");
console.log("A");
console.log("B");
console.log("C");
console.groupEnd();

// ============================================================
// LANGKAH 2: setTimeout (Macrotask)
// ============================================================

console.group("=== Step 2: setTimeout ===");
console.log("Mulai");

setTimeout(() => {
  console.log("Waktu Habis"); // masuk Macrotask Queue
}, 0);

console.log("Selesai");
console.groupEnd();

// ============================================================
// LANGKAH 3: Promise (Microtask)
// ============================================================

console.group("=== Step 3: Promise ===");
console.log("Mulai");

Promise.resolve().then(() => {
  console.log("Promise"); // masuk Microtask Queue
});

console.log("Selesai");
console.groupEnd();

// ============================================================
// LANGKAH 4: Microtask vs Macrotask — Perbandingan
// ============================================================

console.group("=== Step 4: Microtask vs Macrotask ===");
console.log("Mulai");

setTimeout(() => {
  console.log("Waktu Habis"); // Macrotask — antrian terakhir
}, 0);

Promise.resolve().then(() => {
  console.log("Promise"); // Microtask — lebih prioritas dari setTimeout
});

console.log("Selesai");
console.groupEnd();

// Output yang diharapkan:
// Mulai → Selesai → Promise → Waktu Habis

// ============================================================
// LANGKAH 5: Async / Await
// ============================================================

async function test() {
  console.log("1"); // jalan sinkron saat dipanggil

  await Promise.resolve(); // jeda — serahkan kontrol ke Call Stack

  console.log("2"); // dilanjutkan via microtask setelah "4"
}

console.group("=== Step 5: Async/Await ===");
console.log("3"); // jalan dulu (sinkron)
test();            // "1" jalan, lalu await menjeda
console.log("4"); // jalan karena test() sedang ditunda
console.groupEnd();

// Output yang diharapkan: 3 → 1 → 4 → 2

// ============================================================
// LANGKAH 6: Tantangan Tingkat Lanjut
// ============================================================

console.group("=== Step 6: Challenge ===");
console.log("A"); // ① Sinkron

setTimeout(() => {
  console.log("B"); // ④ Macrotask — terakhir
}, 0);

Promise.resolve().then(() => {
  console.log("C"); // ③ Microtask — setelah sinkron
});

console.log("D"); // ② Sinkron
console.groupEnd();

// Output yang diharapkan: A → D → C → B
// Rumus: Sync → Microtask → Macrotask

// ============================================================
// RINGKASAN EVENT LOOP
// ============================================================
console.log(`
╔══════════════════════════════════════════════╗
║           URUTAN PRIORITAS EVENT LOOP        ║
║  1. Kode Sinkron (Call Stack)                ║
║  2. Microtask Queue (Promise .then, await)   ║
║  3. Macrotask Queue (setTimeout, setInterval)║
╚══════════════════════════════════════════════╝
`);
