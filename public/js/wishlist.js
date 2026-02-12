let productId = "";
document.addEventListener('click', async function (e) {
    const button = e.target.closest('#add-to-wishlist');
    productId = button.dataset.productId;
    console.log("productId",productId);
    const response = await addToWishList(productId);
    if (response.status === 401) {
        window.location.href = response.redirect; // redirect to login
        return;
      }
})




async function addToWishList(product_id){

    const response = await fetch('/wishlist/add',{
        method:"post",
        headers: {
            'Content-Type': 'application/json',
            'X-Requested-With': 'XMLHttpRequest',
            'Accept': 'application/json'
          },
        body: JSON.stringify({
            product_id:product_id
        }),
    });
    console.log("response",response);
    return response;
    
}