
// updateCartHtml();
async function loadCart(){
  let existingCarts = await viewCarts(); 
  if (response.status === 401) {
    window.location.href = data.redirect; // redirect to login
    return;
  }
  else{
    return  data.data
  }
  return existingCarts;
}
   // add to cart
   document.addEventListener('click', async function (e) {
    const button = e.target.closest('.add-to-cart');
    if (!button) return;

    console.log('Add to cart', button.dataset.productName);

    // Create product object
    const product = {
      id: button.dataset.productId,
      name: button.dataset.productName,
      image : button.dataset.productImage,
      price: Number(button.dataset.productPrice),
      qty: 1
    };

    // Get existing cart
    // let products = JSON.parse(localStorage.getItem('cart')) || [];
    let cart = await viewCarts();
    // 👇 handle empty cart
    if (!cart) {
      cart = { items: [] };
    }

    console.log('existingCarts',cart);
    let products =  cart;

    

    if (cart.items.length > 0) {
      // Find existing product
      console.log("item.products._id");
    const existing = cart.items.find(item => item.products._id == product.id);
    if(existing){
      console.log("existing",existing);
      existing.quantity += 1;
    }
    else {
      cart.items.push({
        products:product.id,
        quantity : product.qty,
      })
    }
   
    } else {
      cart.items.push({
        products:product.id,
        quantity : product.qty,
      })
    }

    // Save back to localStorage
    // localStorage.setItem('cart', JSON.stringify(products));
    addToCart(JSON.stringify(cart))
    console.log('Updated cart:', cart);
  });


async function addToCart(cartItems){
    console.log("add to cart");
     var cart = JSON.parse(cartItems) || [];
      console.log("ss",cartItems);
      
      
      let cartData = await saveCart(cart);
      console.log("cartData",cartData);
     await updateCartHtml(cartData);
}


async function updateCartHtml(){
  let cartData = await loadCart();
  var html = "";
  let totalPrice = 0;
  console.log("html",cartData);
  cartData.items.forEach(item => {
    const product = item.products;
    html += `
      <table>
        <tbody>
          <tr>
            <td class="product-image">
              <img src="/admin/upload/images/products/${product.image[0]}" alt="${product.name}" width="50">
            </td>
            <td>
             <div class="product-name">${product.name}</div>
             <div> ${item.quantity} * 
             <span class="product-price">$${product.price}</span>
              </div>
            </td>
            <td class="action"><a class="remove" href="#"><i class="fa fa-trash-o"></i></a>
            </td>
          </tr>
      `
      totalPrice += item.quantity * product.price;
  });
      html +=`<tr class ="total">
          <td colspan="2">Total:<td>
          <td>${totalPrice}</td>
          </tr>
          <tr>
          <td colspan="3" class="d-flex justify-content-center">
          <div class="cart-button">
            <a href="/view-cart" title="View Cart">View Cart</a>
            <a href="/" title="Checkout">Checkout</a>
          </div>
          </td>
          </tr>
          </tbody>
          </table>`

      $('.cart-content').html(html);
      $('.cart-products-count').text(cartData.items.length)
}

async function saveCart(items){
    console.log("Save vart");
   const response = await fetch("/cart/add",{
        method:"post",
        headers: {
            'Content-Type': 'application/json'
          },
        body: JSON.stringify({
            items:items
        })
    });
    const data = await response.json();

    if (response.status === 401) {
        window.location.href = data.redirect; // redirect to login
        return;
      }
      else{
        return  data.data
      }
}

async function viewCarts(){
  console.log("view cart");
  const response = await fetch('/cart/getCart',{
    method:"GET",
    headers: {
      'Accept': 'application/json',
      'X-Requested-With': 'XMLHttpRequest'
    }
  });
  console.log(response.status);
  if (response.status === 401) {
    return window.location.href = response.redirect; // redirect to login
  }
  else{
    const result = await response.json()
    console.log("result",result);
    return result.data;
  }
 
}