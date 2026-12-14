const WHATSAPP = "233552898353";
const image = (id) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=800&q=80`;
const initialProducts = [
  {id:"iphone-15-pro",name:"iPhone 15 Pro",category:"iphone",price:11999,description:"Pro performance. Beautifully refined.",image:image("photo-1592750475338-74b7b21085ab"),available:true,badge:"Popular"},
  {id:"iphone-14",name:"iPhone 14",category:"iphone",price:7999,description:"A brilliant everyday upgrade.",image:image("photo-1598327105666-5b89351aff97"),available:true,badge:"Great value"},
  {id:"samsung-s24",name:"Samsung Galaxy S24",category:"samsung",price:8999,description:"Make every day a little smarter.",image:image("photo-1610945265064-0e34e5519bbf"),available:true,badge:"Bestseller"},
  {id:"samsung-a55",name:"Samsung Galaxy A55",category:"samsung",price:4299,description:"All-around performance, great value.",image:image("photo-1610945264803-c22b62d2a7b3"),available:true,badge:"Great value"},
  {id:"pixel-8a",name:"Google Pixel 8a",category:"android",price:4899,description:"Smart photography, made simple.",image:image("photo-1511707171634-5f897ff02aa9"),available:true,badge:"Smart pick"},
  {id:"wireless-earbuds",name:"Wireless Earbuds",category:"accessory",price:399,description:"Clear sound for wherever life takes you.",image:image("photo-1606220945770-b5b6c2c55bf1"),available:true,badge:"Everyday essential"},
  {id:"fast-charger",name:"Fast Charger & Cable",category:"accessory",price:180,description:"Reliable power, ready when you are.",image:image("photo-1583394838336-acd977736f90"),available:true,badge:"Everyday essential"},
  {id:"smart-watch",name:"Smart Watch",category:"smart-device",price:699,description:"A little more connected, every day.",image:image("photo-1523275335684-37898b6baf30"),available:true,badge:"New"},
  {id:"power-bank",name:"Portable Power Bank",category:"accessory",price:320,description:"Extra power for the longer days.",image:image("photo-1609091839311-d5365f9ff1c5"),available:true,badge:"Travel ready"},
  {id:"phone-case",name:"Protective Phone Case",category:"accessory",price:120,description:"A little peace of mind, in your pocket.",image:image("photo-1601593346740-925612772716"),available:true,badge:"Useful little thing"}
];
const categoryNames = {iphone:"Apple iPhone",samsung:"Samsung",android:"Android",accessory:"Accessories","smart-device":"Smart devices"};
const money = (value) => `GH₵ ${Number(value).toLocaleString("en-GH",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const load = (key, fallback) => { try { const value=localStorage.getItem(key); return value ? JSON.parse(value) : fallback; } catch { return fallback; } };
let products = load("smalltime-products", initialProducts);
let cart = load("smalltime-cart", []);
let category = "all";
let query = "";
let toastTimer;
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const save = () => { localStorage.setItem("smalltime-products",JSON.stringify(products)); localStorage.setItem("smalltime-cart",JSON.stringify(cart)); };
const safe = (text="") => String(text).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
function notify(message){const toast=$("#toast");toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400);}
function drawProducts(){
  const filtered=products.filter(item=>(category==="all"||item.category===category)&&`${item.name} ${item.description} ${categoryNames[item.category]}`.toLowerCase().includes(query.toLowerCase()));
  $("#productGrid").innerHTML=filtered.map(item=>`<article class="product-card">
    <div class="product-image"><img src="${safe(item.image)}" alt="${safe(item.name)}" loading="lazy" /><span class="product-badge">${safe(item.badge||categoryNames[item.category]||"Selected for you")}</span></div>
    <div class="product-info"><div class="product-meta"><span class="product-category">${safe(categoryNames[item.category]||"Mobile tech")}</span><span class="availability ${item.available?"":"unavailable"}">${item.available?"In stock":"Out of stock"}</span></div>
    <h3>${safe(item.name)}</h3><p class="product-description">${safe(item.description||"A great addition to your everyday.")}</p>
    <div class="product-bottom"><strong class="product-price">${money(item.price)}</strong><div class="product-actions"><button class="small-action" data-detail="${safe(item.id)}">Details</button><button class="small-action primary" data-add="${safe(item.id)}" ${item.available?"":"disabled"}>${item.available?"Add to bag":"Unavailable"}</button></div></div></div></article>`).join("");
  $("#emptyState").hidden=filtered.length>0;
  $("#productGrid").hidden=filtered.length===0;
}
function updateCart(){
  const count=cart.reduce((sum,line)=>sum+line.quantity,0), total=cart.reduce((sum,line)=>sum+line.price*line.quantity,0);
  $("#cartCount").textContent=count;$("#drawerCount").textContent=`(${count})`;$("#cartSubtotal").textContent=money(total);
  $("#cartItems").innerHTML=cart.map(line=>`<div class="cart-line"><img src="${safe(line.image)}" alt="" /><div><h3>${safe(line.name)}</h3><span class="line-price">${money(line.price)}</span><div class="quantity-control"><button data-quantity="${safe(line.id)}" data-delta="-1" aria-label="Decrease quantity">−</button><span>${line.quantity}</span><button data-quantity="${safe(line.id)}" data-delta="1" aria-label="Increase quantity">+</button></div></div><button class="remove-item" data-remove="${safe(line.id)}">Remove</button></div>`).join("");
  $("#cartEmpty").style.display=cart.length?"none":"flex";$("#cartSummary").style.display=cart.length?"block":"none";
  save();
}
function addToCart(id){const product=products.find(item=>item.id===id);if(!product||!product.available)return;const found=cart.find(line=>line.id===id);if(found)found.quantity++;else cart.push({id:product.id,name:product.name,price:Number(product.price),image:product.image,quantity:1});updateCart();notify(`${product.name} added to your bag`);}
function showCart(){closeModals();$("#overlay").hidden=false;$("#cartDrawer").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");document.body.classList.add("no-scroll");}
function hideCart(){ $("#cartDrawer").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true");if(!$$(".modal:not([hidden])").length){$("#overlay").hidden=true;document.body.classList.remove("no-scroll");}}
function closeModals(){ $$(".modal").forEach(modal=>modal.hidden=true);$("#overlay").hidden=true;document.body.classList.remove("no-scroll"); }
function showModal(id){hideCart();$("#overlay").hidden=true;const modal=$(id);modal.hidden=false;document.body.classList.add("no-scroll");const field=$("input:not([type=hidden]),textarea",modal);if(field)field.focus();}
async function compressProductImage(file){
  if(file.size>12*1024*1024)throw new Error("Choose an image smaller than 12 MB.");
  let bitmap;
  try{bitmap=await createImageBitmap(file);}catch{throw new Error("That image could not be opened. Try another image file.");}
  const scale=Math.min(1,900/Math.max(bitmap.width,bitmap.height)),canvas=document.createElement("canvas");
  canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
  const context=canvas.getContext("2d");if(!context){bitmap.close();throw new Error("Image processing is unavailable in this browser.");}
  context.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/jpeg",.78));
  if(!blob)throw new Error("The image could not be prepared. Try another image file.");
  return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(new Error("The image could not be read."));reader.onload=()=>resolve(reader.result);reader.readAsDataURL(blob);});
}
function drawManager(){
  $("#managerList").innerHTML=products.map(item=>`<div class="manager-row"><span>${safe(item.name)} <small>· ${money(item.price)} · ${item.available?"In stock":"Out of stock"}</small></span><div><button data-edit="${safe(item.id)}">Edit</button><button data-stock="${safe(item.id)}">${item.available?"Mark out of stock":"Restock"}</button><button data-delete="${safe(item.id)}">Delete</button></div></div>`).join("");
}
function checkout(){
  if(!cart.length){notify("Your bag is empty");return;}
  $("#checkoutItems").innerHTML=cart.map(line=>`<div class="checkout-item"><span>${safe(line.name)} × ${line.quantity}</span><strong>${money(line.price*line.quantity)}</strong></div>`).join("");
  $("#checkoutSubtotal").textContent=money(cart.reduce((sum,line)=>sum+line.price*line.quantity,0));hideCart();showModal("#checkoutModal");
}
$("#categoryTabs").addEventListener("click",event=>{const btn=event.target.closest("[data-category]");if(!btn)return;category=btn.dataset.category;$$(".category-tab").forEach(tab=>tab.classList.toggle("active",tab===btn));drawProducts();});
$("#productSearch").addEventListener("input",event=>{query=event.target.value;drawProducts();});
$("#searchTrigger").addEventListener("click",()=>{$("#shopSearch").scrollIntoView({behavior:"smooth",block:"center"});setTimeout(()=>$("#productSearch").focus(),350);});
$("#productGrid").addEventListener("click",event=>{
  const add=event.target.closest("[data-add]");if(add){addToCart(add.dataset.add);return;}
  const details=event.target.closest("[data-detail]");if(details){const item=products.find(product=>product.id===details.dataset.detail);if(item){$("#detailContent").innerHTML=`<div class="detail-body"><img src="${safe(item.image)}" alt="${safe(item.name)}" /><div><span class="product-category">${safe(categoryNames[item.category])}</span><h3>${safe(item.name)}</h3><p>${safe(item.description)}</p><span class="availability ${item.available?"":"unavailable"}">${item.available?"In stock":"Out of stock"}</span><strong class="detail-price">${money(item.price)}</strong><button class="button button-navy" data-detail-add="${safe(item.id)}" ${item.available?"":"disabled"}>${item.available?"Add to bag":"Currently unavailable"} <span>↗</span></button></div></div>`;showModal("#detailModal");}}
});
$("#detailContent").addEventListener("click",event=>{const button=event.target.closest("[data-detail-add]");if(button){addToCart(button.dataset.detailAdd);closeModals();}});
$("#cartItems").addEventListener("click",event=>{
  const remove=event.target.closest("[data-remove]");if(remove){cart=cart.filter(line=>line.id!==remove.dataset.remove);updateCart();return;}
  const quantity=event.target.closest("[data-quantity]");if(quantity){const line=cart.find(item=>item.id===quantity.dataset.quantity);if(line){line.quantity+=Number(quantity.dataset.delta);if(line.quantity<=0)cart=cart.filter(item=>item.id!==line.id);updateCart();}}
});
$("#openCart").addEventListener("click",showCart);$("#overlay").addEventListener("click",()=>{hideCart();closeModals();});$$("[data-close]").forEach(button=>button.addEventListener("click",hideCart));
$$("[data-modal-close]").forEach(button=>button.addEventListener("click",closeModals));$$(".checkout-trigger").forEach(button=>button.addEventListener("click",checkout));
$("#checkoutForm").addEventListener("submit",event=>{
  event.preventDefault();if(!cart.length){closeModals();notify("Your bag is empty");return;}
  const form=new FormData(event.currentTarget), lines=cart.map(line=>`• ${line.name} × ${line.quantity} — ${money(line.price*line.quantity)}`).join("\n");
  const total=cart.reduce((sum,line)=>sum+line.price*line.quantity,0);
  const message=`Hello Small Time Phones and Accessories! I'd like to place an order:\n\n${lines}\n\nSubtotal: ${money(total)}\n\nName: ${form.get("name")}\nPhone: ${form.get("phone")}\nDelivery location: ${form.get("location")}${form.get("notes")?`\nNotes: ${form.get("notes")}`:""}\n\nPlease confirm availability, delivery fee and payment details.`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");cart=[];updateCart();closeModals();event.currentTarget.reset();notify("Your order details are ready in WhatsApp");
});
$("#contactForm").addEventListener("submit",event=>{event.preventDefault();const form=new FormData(event.currentTarget);const message=`Hello Small Time Phones and Accessories! My name is ${form.get("name")}.\n\n${form.get("message")}`;window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");event.currentTarget.reset();});
$("#manageProducts").addEventListener("click",()=>{drawManager();showModal("#manageModal");});
$("#productForm").addEventListener("submit",async event=>{
  event.preventDefault();const data=new FormData(event.currentTarget), id=data.get("id"), existing=products.find(item=>item.id===id);
  const name=String(data.get("name")).trim(), categoryValue=String(data.get("category")), price=Number(data.get("price"));
  let productImage=String(data.get("image")).trim()||image("photo-1511707171634-5f897ff02aa9");
  const uploadedImage=data.get("imageFile");
  if(uploadedImage instanceof File&&uploadedImage.size){try{productImage=await compressProductImage(uploadedImage);}catch(error){notify(error.message);return;}}
  const item={id:id||`${categoryValue}-${Date.now()}`,name,category:categoryValue,price,description:String(data.get("description")).trim()||"A great addition to your everyday.",image:productImage,available:existing?existing.available:true,badge:existing?.badge||categoryNames[categoryValue]};
  if(existing)products=products.map(product=>product.id===id?item:product);else products.unshift(item);
  save();drawProducts();drawManager();resetProductForm();notify(existing?"Product updated":"Product added");
});
function resetProductForm(){const form=$("#productForm");form.reset();form.elements.id.value="";$("#cancelEdit").hidden=true;}
$("#cancelEdit").addEventListener("click",resetProductForm);
$("#managerList").addEventListener("click",event=>{
  const target=event.target.closest("button");if(!target)return;const item=products.find(product=>product.id===target.dataset.edit||product.id===target.dataset.stock||product.id===target.dataset.delete);if(!item)return;
  if(target.dataset.edit){const form=$("#productForm");form.elements.id.value=item.id;form.elements.name.value=item.name;form.elements.category.value=item.category;form.elements.price.value=item.price;form.elements.image.value=item.image;form.elements.description.value=item.description;$("#cancelEdit").hidden=false;form.scrollIntoView({behavior:"smooth",block:"center"});}
  if(target.dataset.stock){item.available=!item.available;save();drawProducts();drawManager();}
  if(target.dataset.delete){products=products.filter(product=>product.id!==item.id);cart=cart.filter(line=>line.id!==item.id);save();drawProducts();drawManager();updateCart();notify("Product removed");}
});
$("#menuToggle").addEventListener("click",()=>{const nav=$("#mainNav"),opened=nav.classList.toggle("open");$("#menuToggle").setAttribute("aria-expanded",String(opened));});
$("#mainNav").addEventListener("click",event=>{if(event.target.closest("a")){$("#mainNav").classList.remove("open");$("#menuToggle").setAttribute("aria-expanded","false");}});
document.addEventListener("keydown",event=>{if(event.key==="Escape"){hideCart();closeModals();}});
$("#year").textContent=new Date().getFullYear();drawProducts();updateCart();
