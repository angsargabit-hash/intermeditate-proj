const cart = []
let quantity = document.querySelector('.quantity')
function updateQuantity() {
    document.querySelector('.minus').addEventListener('click',()=>{
        let quantitty = Number(document.querySelector('.quantity').innerHTML)
        if(quantitty <=0) {
            quantitty = 0
        } else {
            quantitty -=1
        }
        quantity.innerHTML = quantitty;
    })
    document.querySelector('.plus').addEventListener('click',()=>{
        const quanNum = Number(document.querySelector('.quantity').innerHTML) 
        quantity.innerHTML=quanNum+1
    })
}
updateQuantity()
document.querySelector('.Add-to').addEventListener('click', () => {
 const imageSrc = document.querySelector('.main-image').src
    const quantityValue = parseInt(quantity.innerHTML) || 0

    const priceText = document.querySelector('.price').innerHTML
    const unitPrice = parseFloat(priceText.replace(/[^0-9.]/g, ''))

    const existingItem = cart.find(item => item.image === imageSrc)

    if (existingItem) {
        existingItem.quantity += quantityValue
        existingItem.price = existingItem.quantity * unitPrice
    } else {
        cart.push({
            image: imageSrc,
            quantity: quantityValue,
            unitPrice:unitPrice,
            price: unitPrice * quantityValue
        })
    }
    document.querySelector('.checkout-button').classList.add('show-button')
    console.log(cart)
    document.querySelector('.product-quantity').innerHTML = quantityValue
    addToCart()
})
function addToCart() {
    let html = ''
    let totalQuantity = 0
    cart.forEach((cartItem)=>{
        const priceText = document.querySelector('.price').innerHTML
        const unitPrice = parseFloat(priceText.replace(/[^0-9.]/g, ''))
        const image = cartItem.image
        const quantity = cartItem.quantity
        totalQuantity+=quantity
        const price = cartItem.price
        html+=` <div class="container" data-image="${image}" style="display: flex; align-items: center; gap: 1rem;">
      <div>
        <img width="60px" style="border-radius: 1rem;"  src="${image}" alt="">
      </div>
      <div>
        <p>Fall Limited Edition Efition Sneakers</p>
        <p>$${unitPrice} * ${quantity}      <span style="font-weight: bold; font-family: sans-serif;">$${unitPrice*quantity}</span></p>
      </div>
      <div>
        <img class="delete-from-cart" src="images/icon-delete.svg" alt="">
      </div>`
    })
    document.querySelector('.product-list').innerHTML = html 
    document.querySelector('.product-quantity').innerHTML = totalQuantity
}

document.querySelector('.basket-product').addEventListener('click',()=>{
    if(document.querySelector('.cart-items').classList.contains('product-list-show')){
        document.querySelector('.cart-items').classList.remove('product-list-show')
    } else {
        document.querySelector('.cart-items').classList.add('product-list-show')
    }
    
})

document.querySelector('.product-list').addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.delete-from-cart')
    if (!deleteBtn) return
    const cartItemEl = deleteBtn.closest('.container')
    const imageSrc = cartItemEl.dataset.image

    // ❌ remove from array
    const index = cart.findIndex(item => item.image === imageSrc)
    if (index !== -1) cart.splice(index, 1)

    // 🔄 re-render cart
    addToCart()
    document.querySelector('.checkout-button').classList.remove('show-button')
    document.querySelector('.product-list').innerHTML = `<p style="text-align: center;">No product here</p>`
})

let flag = true
document.querySelector('.main-image').addEventListener('click',()=>{
    if(flag ===true) {
        document.querySelector('.image-view').classList.add('zoom-photo')
        document.body.classList.add('dark-display')
    }
})
document.querySelector('.close').addEventListener('click',()=>{
      document.querySelector('.image-view').classList.remove('zoom-photo')
        document.body.classList.remove('dark-display')
}) 
  

