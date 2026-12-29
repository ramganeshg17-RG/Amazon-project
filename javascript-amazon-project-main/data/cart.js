 export let cartItems=[];
 export function addToCart(productId){
   let matchingItem;
     cartItems.forEach((cartItem) =>{
       if(productId===cartItem.productId){
         matchingItem=cartItem;
       }
     });
     const Quantity=document.querySelector(`.js-quantity-selector-${productId}`).value;
     if(matchingItem){
       matchingItem.quantity+=parseInt(Quantity);
     }else{
       cartItems.push({
         productId,
         quantity : parseInt(Quantity)
       });
     }
 }