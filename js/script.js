document.addEventListener("DOMContentLoaded", () => {
    const track = document.getElementById("igTrack");
    if (!track) return;

    // aplica imagem em TODOS os posts (originais + duplicados)
    function applyImages() {
        document.querySelectorAll(".post").forEach(post => {
            const img = post.dataset.img;
            if (img) {
                post.style.backgroundImage = `url(${img})`;
            }
        });
    }

    applyImages();

    // duplica para scroll infinito
    track.innerHTML += track.innerHTML;

    applyImages();

    let position = 0;
    const speed = 0.4;

    function animate() {
        position += speed;

        const halfHeight = track.scrollHeight / 2;
        if (position >= halfHeight) {
            position = 0;
        }

        track.style.transform = `translateY(-${position}px)`;
        requestAnimationFrame(animate);
    }

    animate();
});
