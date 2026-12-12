const navLink = document.getElementById('navlinks')
const overlay = document.getElementById('overlay')
const galleryDiv = document.getElementById('galleryDialogue')
const previewImg = document.getElementById('previewImg')
const images = document.querySelectorAll('.media-item img')
const closeGallery = document.getElementById('closeGallery')

const allBtn = document.getElementById('all')
const imgBtn = document.getElementById('img')
const videoBtn = document.getElementById('video')
const audioBtn = document.getElementById('audio')
const mediaContainer = document.querySelector('.media-container')

const Loader = document.getElementById('load')

function openSideBar() {
    navLink.style.right = '0'
    overlay.style.display = 'block'
}

function closeSideBar() {
    navLink.style.right = '-100rem'
    overlay.style.display = 'none'
}

// function closeGalleryBox() {
//     galleryDiv.style.display = 'none'
// }

images.forEach(img => {
    img.addEventListener("click", () => {
        previewImg.src = img.src;
        galleryDiv.style.display = 'block';
    });
});

if (allBtn && imgBtn && videoBtn && audioBtn && mediaContainer) {
closeGallery.addEventListener("click", () => {
    galleryDiv.style.display = 'none'
})
}


// Loader initiator
if (Loader) {
    window.addEventListener("load", () => {
        Loader.classList.add("hide");
    });
}

