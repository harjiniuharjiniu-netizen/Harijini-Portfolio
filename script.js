const images = [
    "https://picsum.photos/id/1015/800/600",
    "https://picsum.photos/id/1018/800/600",
    "https://picsum.photos/id/1025/800/600",
    "https://picsum.photos/id/1035/800/600",
    "https://picsum.photos/id/1043/800/600",
    "https://picsum.photos/id/1069/800/600"
];

let currentIndex = 0;

function openImage(index) {
    currentIndex = index;

    const lightbox = document.getElementById("lightbox");
    const largeImage = document.getElementById("largeImage");

    lightbox.style.display = "flex";
    largeImage.src = images[currentIndex];
}

function closeImage() {
    document.getElementById("lightbox").style.display = "none";
}

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    document.getElementById("largeImage").src = images[currentIndex];
}
