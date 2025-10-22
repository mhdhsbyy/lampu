let lampuNyala = false; // kondisi awal mati

function toggleLampu() {
  const lampu = document.getElementById("lampu");
  const tombol = document.getElementById("tombol");

  if (!lampuNyala) {
    lampu.src = "lampu-on.jpg"; // gambar lampu menyala
    tombol.innerText = "Matikan Lampu";
    tombol.classList.add("off");
    lampuNyala = true;
  } else {
    lampu.src = "lampu-off.jpg"; // gambar lampu mati
    tombol.innerText = "Nyalakan Lampu";
    tombol.classList.remove("off");
    lampuNyala = false;
  }
}