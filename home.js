let allProducts = [
    {id:1, name:"Premium Salmon Kibble", price:"$49.99", category:"Food", rating:"⭐️⭐️⭐️⭐️", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqFiGW126XwOj6O1aeR5INQbFILHJwjy6V5A&s"},
    {id:2, name:"Laser Pointer & Toy Set", price:"$12.50", category:"Toy", rating:"⭐️⭐️⭐️⭐️⭐️", img:"https://www.gosupps.com/media/catalog/product/cache/25/image/1500x/040ec09b1e35df139433887a97daa66f/7/1/71ky0QGBMeL._AC_SL1500_.jpg"},
    {id:3, name:"Heavy Duty Leash (5ft)", price:"$19.99", category:"Accessories", rating:"⭐️⭐️⭐️", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSRHrHQlsjuxii2VV8b-fwjWvKiGqPqgger_A&s"},
    {id:4, name:"Soft-Sided Pet Carrier", price:"$75.00", category:"Travel", rating:"⭐️⭐️⭐️⭐️", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRqE29Lk-sOLrbzCVQ7f_g3qaktMZ27enU5NQ&s"},
    {id:5, name:"Sensitive Skin Shampoo", price:"$18.99", category:"Hygiene", rating:"⭐️⭐️⭐️⭐️", img:"https://i5.walmartimages.com/seo/Free-Clear-Hair-Shampoo-for-Sensitive-Skin-Preservative-Free-12-oz_cdeb1dcb-50fe-44cb-861b-4a8b50d7c3d4.85aba5c8eb4085f5942f02c233f1351c.jpeg"},
    {id:6, name:"Tall Cat Scratching Post", price:"$35.00", category:"Toy", rating:"⭐️⭐️⭐️⭐️⭐️", img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQPe8Ne3vdHpiLW1ZEq7p7dl4KMMP19qkDrg&s"}
];

let productsBox = document.getElementById('products');

allProducts.forEach(p=>{
    productsBox.innerHTML+=`
    <div class="product-card shop-style">
        <div class="card-image-wrapper">
            <img src="${p.img}" alt="${p.name}">
        </div>
        <div class="card-content-shop">
            <span class="category-tag">${p.category}</span>
            <h4>${p.name}</h4>
            <div class="rating">${p.rating}</div>
            <p class="product-price">${p.price}</p>
            <button class="buy-btn">Add to Cart</button>
        </div>
    </div>
    `;
});

const animals = [
    { id:1,name:"Luna",breed:"Golden Retriever",age:"2 years",location:"Los Angeles",price:800,type:"sale",contact:"LunaOwner"},
    {id:2,name:"Whiskers",breed:"Persian",age:"3 years",location:"New York",price:0,type:"free",contact:"WhiskersAdoption"},
    {id:3,name:"Max",breed:"German Shepherd",age:"4 years",location:"Chicago",price:1200,type:"sale",contact:"MaxOwner"},
    {id:4,name:"Bella",breed:"Siamese",age:"1 year",location:"Miami",price:600,type:"sale",contact:"BellaHome"},
    {id:5,name:"Charlie",breed:"Labrador",age:"6 months",location:"Austin",price:0,type:"free",contact:"CharlieAdoption"},
  ];
  
  const list = document.getElementById("list");
  const search = document.getElementById("search");
  const filter = document.getElementById("filter");
  
  function render(data){
    list.innerHTML = "";
    data.forEach(a => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `
        <h3>${a.name}</h3>
        <p>${a.breed}</p>
        <p>${a.age} • ${a.location}</p>
        <div class="price">${a.price === 0 ? "Free" : "$"+a.price}</div>
        <button onclick="openModal('${a.name}','${a.contact}')">Contact</button>
      `;
      list.appendChild(div);
    });
  }
  
  render(animals);
  
  function applyFilter(){
    let result = animals.filter(a =>
      a.name.toLowerCase().includes(search.value.toLowerCase())
    );
  
    if(filter.value !== "all"){
      result = result.filter(a => a.type === filter.value);
    }
  
    render(result);
  }
  
  search.addEventListener("input", applyFilter);
  filter.addEventListener("change", applyFilter);
  
  // MODAL
  const modal = document.getElementById("modal");
  const modalTitle = document.getElementById("modalTitle");
  const contactHandle = document.getElementById("contactHandle");
  
  function openModal(name,contact){
    modal.style.display = "flex";
    modalTitle.innerText = "Contact about " + name;
    contactHandle.value = contact;
  }
  
  document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
  }
  
  document.getElementById("sendMsg").onclick = () => {
    alert("Message sent!");
    modal.style.display = "none";
  }