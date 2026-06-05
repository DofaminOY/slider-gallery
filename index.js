const root = document.querySelector('#root') //Родитель из html
let imageIndex = 0 //индекс изображения

//массив картинок
const images = [
  'https://www.vinterier.ru/pictures/shop/krasivyiy-peiyzag-kartina-maslom-40x30.jpg',
  'https://kartin.papik.pro/uploads/posts/2023-07/thumbs/1688461053_kartin-papik-pro-p-kartinki-priroda-leto-krasivie-v-khoroshem-56.jpg',
  'https://img.magnific.com/free-photo/waterfall-chae-son-national-park-lampang-thailand_554837-639.jpg',
  'https://media.istockphoto.com/id/1403500817/photo/the-craggies-in-the-blue-ridge-mountains.jpg?s=612x612&w=0&k=20&c=N-pGA8OClRVDzRfj_9AqANnOaDS3devZWwrQNwZuDSk=',
  'https://media.istockphoto.com/id/1403500817/photo/the-craggies-in-the-blue-ridge-mountains.jpg?s=612x612&w=0&k=20&c=N-pGA8OClRVDzRfj_9AqANnOaDS3devZWwrQNwZuDSk=',
]

//основные контейнеры (окно, картинки, кнопки)
const frame = document.createElement('div')
const cards = document.createElement('div')
const triggers = document.createElement('div')

const leftBtn = document.createElement('button')
const rightBtn = document.createElement('button')

leftBtn.textContent = '<'
rightBtn.textContent = '>'
leftBtn.addEventListener('click', goLeft)
rightBtn.addEventListener('click', goRight)

triggers.classList.add('trigger')
triggers.append(leftBtn, rightBtn)
frame.append(triggers)

frame.classList.add('frame')
cards.classList.add('cards')

//рендер картинок и всего остального
for (let i = 0; i < images.length; i++) {
  const card = document.createElement('div')
  card.classList.add('card')
  card.style.backgroundImage = `url("${images[i]}")`
  cards.append(card)
}

frame.append(cards)
root.append(frame)

//функции для перемотки

function showImage() {
  cards.style.left = `${-1 * imageIndex * 500}px`
  updateActiveButtons()
}

function goLeft() {
  if (imageIndex !== 0) {
    imageIndex--
    showImage()
  }
}

function goRight() {
  if (imageIndex < images.length - 1) {
    imageIndex++
    showImage()
  }
}

//отображение текущей картинки

function createRounds() {
  const container = document.createElement('div')
  container.classList.add('rounds')

  for (let i = 0; i < images.length; i++) {
    const button = document.createElement('button')
    button.classList.add('roundedButton')

    container.append(button)

    button.addEventListener('click', () => {
      imageIndex = i
      showImage()
    })
  }

  frame.append(container)
}

function updateActiveButtons() {
  const allButtons = document.querySelectorAll('.roundedButton')

  for (let j = 0; j < allButtons.length; j++) {
    allButtons[j].classList.remove('active')
  }

  allButtons[imageIndex].classList.add('active')
}

createRounds()
updateActiveButtons()