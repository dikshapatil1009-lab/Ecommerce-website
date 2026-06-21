const products=[

{
name:"Laptop",
price:50000,
image:"https://www.bing.com/images/search?view=detailV2&ccid=nPc%2flGgF&id=150F9711EB96791D8C0AC127708236884151BCEF&thid=OIP.nPc_lGgFDLSeEYQm-1QESAHaGQ&mediaurl=https%3a%2f%2fst1.photogallery.ind.sh%2fwp-content%2fuploads%2findiacom%2fhp-laptop-15s-202408-1723960966.jpg%3fimpolicy%3dMedium_Widthonly%26w%3d700&exph=592&expw=700&q=laptop+image+having+worth+rs.50k&FORM=IRPRST&ck=6735B2CDA0070AE6EAABF19AA8E3FBCA&selectedIndex=0&itb=0"
},

{
name:"Phone",
price:20000,
image:"https://www.bing.com/images/search?view=detailV2&ccid=iEN5Frel&id=1EB20A7798DEB4EC1672ED79D9920663B0A183B7&thid=OIP.iEN5Frel9OpO_0KykveOqQHaEK&mediaurl=https%3a%2f%2fimages.gizbot.com%2fimg%2f2025%2f09%2fmotorolabbd-1758281925.jpg&exph=675&expw=1200&q=mobile+image+having+worth+rs.20k&FORM=IRPRST&ck=CFA51BA94A54723EBA2D8D19434CA414&selectedIndex=9&itb=0"
},

{
name:"Headphones",
price:3000,
image:"https://www.bing.com/images/search?view=detailV2&ccid=EuM3qmG%2b&id=DF8198F5EDE3CF8B72F0A04906522E61D4CC15D0&thid=OIP.EuM3qmG-ZUTkk9CGv6Cl5QHaHa&mediaurl=https%3a%2f%2fi0.wp.com%2fwww.smartprix.com%2fbytes%2fwp-content%2fuploads%2f2023%2f04%2f2-10.webp%3fssl%3d1%26quality%3d80%26w%3d1200&exph=1200&expw=1200&q=headphones+image+having+worth+rs.3k&FORM=IRPRST&ck=B8B38DE2986D47D36EA8407664ED5387&selectedIndex=1&itb=0"
},

{
name:"Watch",
price:2500,
image:"https://www.bing.com/images/search?view=detailV2&ccid=rtjLV6NR&id=465F79CF09D9DF1400CA46205BEAC1C23108B4F8&thid=OIP.rtjLV6NROjRpUKu_tlHE_gHaC7&mediaurl=https%3a%2f%2fd88af436618eb577b5e2-f01cec007b719b5f79502bffd63464ad.ssl.cf3.rackcdn.com%2fsayuig%2fmain%2foct2025%2f05%2fWatch_Condition.webp&exph=450&expw=1136&q=watch+image+having+worth+rs.2.5k&FORM=IRPRST&ck=1A858E47A8AAC5DD7F15506450D7C0E1&selectedIndex=30&itb=0"
}

];

let cart=[];

function displayProducts(arr){

let html="";

arr.forEach((p,index)=>{

html+=`

<div class="card">

<img src="${p.image}">

<h3>${p.name}</h3>

<p>₹${p.price}</p>

<button onclick="addToCart(${index})">

Add To Cart

</button>

</div>

`;

});

document.getElementById("products").innerHTML=html;

}

displayProducts(products);


function addToCart(index){

cart.push(products[index]);

document.getElementById("count").innerText=cart.length;

}


function showCart(){

let html="<h2>Cart Items</h2>";

cart.forEach(item=>{

html+=`
<p>${item.name} - ₹${item.price}</p>
`;

});

document.getElementById("cartBox").innerHTML=html;

}


function searchProduct(){

let value=document.getElementById("search")
.value.toLowerCase();

let filtered=products.filter(p=>

p.name.toLowerCase().includes(value)

);

displayProducts(filtered);

}