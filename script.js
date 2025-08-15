let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal("", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal("", {
     ...scrollRevealOption,
     delay: 400,
});

let productarr = [
{
image : "https://www.sportsa.co.za/cdn/shop/files/SportSA_Shoe_Background_Template_-_2025-07-18T122316.196.jpg?v=1752834478",
price : 430
},
{
image : "https://diamu.com.bd/wp-content/uploads/2024/07/AC-Milan-Home-Kit-2024-25.jpg",
price : 500
},
{
image : "https://media.foot-store.com/catalog/product/cache/image/1800x/9df78eab33525d08d6e5fb8d27136e95/a/d/adidas_je6077_1_apparel_photography_front_view_white.jpg",
price : 300
},
];
let highBtn = document.querySelector(".HighToLow");
let lowBtn = document.querySelector(".lowToHigh");
let productContainer = document.querySelector(".productContainer");
highBtn.addEventListener("click",()=>{
productContainer.innerHTML = "";
let hello = productarr.filter(p=> p.price > 300);
hello.filter((item)=>{
let div = document.createElement("div");
div.classList.add("w-[250px]","h-[350px]","border","border-gray-200","bg-white","rounded-xl","p-4","shadow-lg","flex","flex-col","justify-between","items-center");
let imageOf = document.createElement("img");
imageOf.classList.add("object-cover","w-[200px]","h-[200px]","rounded-lg","shadow-md","p-[5px]");
imageOf.src = item.image;
let pricetag = document.createElement("h1");
pricetag.classList.add("text-[20px]","font-semibold");
pricetag.innerHTML = `Price : ${item.price} Taka`
let btn = document.createElement("button");
btn.className = "mt-4 px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer";
btn.innerHTML = `Buy`;
div.appendChild(imageOf);
div.appendChild(pricetag);
div.appendChild(btn)
productContainer.appendChild(div);
});
});
lowBtn.addEventListener("click",()=>{
productContainer.innerHTML = "";
let hello = productarr.filter(p=> p.price <= 300);
hello.filter((item)=>{
let div = document.createElement("div");
div.classList.add("w-[250px]","h-[350px]","border","border-gray-200","bg-white","rounded-xl","p-4","shadow-lg","flex","flex-col","justify-between","items-center");
let imageOf = document.createElement("img");
imageOf.classList.add("object-cover","w-[200px]","h-[200px]","rounded-lg","shadow-md","p-[5px]");
imageOf.src = item.image;
let pricetag = document.createElement("h1");
pricetag.classList.add("text-[20px]","font-semibold");
pricetag.innerHTML = `Price : ${item.price} Taka`
let btn = document.createElement("button");
btn.className = "mt-4 px-6 py-2 bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold rounded-lg shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-400 cursor-pointer";
btn.innerHTML = `Buy`;
div.appendChild(imageOf);
div.appendChild(pricetag);
div.appendChild(btn)
productContainer.appendChild(div);
});
});