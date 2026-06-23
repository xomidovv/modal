const button = document.querySelector('#show-modal-btn')
const modal=document.querySelector(".modal")

function toggleModal() {
button.classList.toggle('hidden')
modal.classList.toggle('hidden')
}