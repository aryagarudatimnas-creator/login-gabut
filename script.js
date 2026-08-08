// Mengambil elemen dari HTML berdasarkan ID
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// Jika tombol "Daftar" (di panel biru) diklik
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});

// Jika tombol "Masuk" (di panel biru) diklik
signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});