
const images = [
    "https://picsum.photos/id/1015/500/350",
    "https://picsum.photos/id/1018/500/350",
    "https://picsum.photos/id/1025/500/350",
    "https://picsum.photos/id/1035/500/350",
    "https://picsum.photos/id/1043/500/350",
    "https://picsum.photos/id/1069/500/350"
];

let currentIndex = 0;

function openImage(index) {
    currentIndex = index;
    document.getElementById("lightbox").style.display = "flex";
    document.getElementById("largeImage").src = images[currentIndex];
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
