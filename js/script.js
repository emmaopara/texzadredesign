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
    navLink.style.transform = 'translateX(0)'
    overlay.style.display = 'block'
}

function closeSideBar() {
    navLink.style.transform = 'translateX(100%)'
    overlay.style.display = 'none'
}

function openGalleryBox(img) {
    if (!galleryDiv || !previewImg || !img) return

    previewImg.src = img.currentSrc || img.src
    previewImg.alt = img.alt || 'Gallery image preview'
    galleryDiv.style.display = 'block'
    galleryDiv.setAttribute('aria-hidden', 'false')
    document.body.style.overflow = 'hidden'

    if (closeGallery) closeGallery.setAttribute('aria-expanded', 'true')
}

function closeGalleryBox() {
    if (!galleryDiv) return

    galleryDiv.style.display = 'none'
    galleryDiv.setAttribute('aria-hidden', 'true')
    if (previewImg) {
        previewImg.src = ''
        previewImg.alt = ''
    }
    document.body.style.overflow = ''

    if (closeGallery) closeGallery.setAttribute('aria-expanded', 'false')
}

images.forEach(img => {
    img.style.cursor = 'pointer'
    img.addEventListener('click', event => {
        event.stopPropagation()
        openGalleryBox(img)
    })
})

if (closeGallery) {
    closeGallery.addEventListener('click', event => {
        event.stopPropagation()
        closeGalleryBox()
    })
}

if (galleryDiv) {
    galleryDiv.addEventListener('click', event => {
        if (event.target === galleryDiv) closeGalleryBox()
    })
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && galleryDiv?.style.display === 'block') {
        closeGalleryBox()
    }
})

// Loader initiator
if (Loader) {
    window.addEventListener("load", () => {
        Loader.classList.add("hide");
    });
}

const mediaButtons = document.querySelectorAll('.media-tags button')

mediaButtons.forEach(button => {
    button.setAttribute('aria-pressed', button.classList.contains('active-media') ? 'true' : 'false')

    button.addEventListener('click', () => {
        const selectedType = button.id

        mediaButtons.forEach(mediaButton => {
            mediaButton.classList.remove('active-media')
            mediaButton.setAttribute('aria-pressed', 'false')
        })

        button.classList.add('active-media')
        button.setAttribute('aria-pressed', 'true')

        document.querySelectorAll('.media-item').forEach(item => {
            if (selectedType === 'all') {
                item.hidden = false
                return
            }

            item.hidden = !item.querySelector(selectedType)
        })

        if (typeof mediaContainer !== 'undefined' && mediaContainer) {
            mediaContainer.scrollLeft = 0
        }
    })
})

