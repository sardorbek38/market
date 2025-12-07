// function likePet(petId){
//     let liked = JSON.parse(localStorage.getItem("likedPets")) || [];
//     if(!liked.includes(petId)){
//         liked.push(petId);
//     }
//     localStorage.setItem("likedPets", JSON.stringify(liked));
// }


// let liked = JSON.parse(localStorage.getItem("likedPets")) || [];
// console.log(liked); // shu yerdan list chiqarib berasan








// let pets = [
//     { id:1, name:"Luna", type:"Golden Retriever", price:100 },
//     { id:2, name:"Whiskers", type:"Persian Cat", price:80 }
//   ];
  
//   let box = document.getElementById("pets");
  
//   pets.forEach(p => {
//     box.innerHTML += `
//       <div class="card">
//         <h2>${p.name}</h2>
//         <p>${p.type}</p>
//         <p>${p.price}$</p>
//         <button onclick="likePet(${p.id})">❤ Like</button>
//       </div>`;
//   });
  


















document.addEventListener('DOMContentLoaded', function() {
  // Services Slider
  var servicesSwiper = new Swiper('.services-slider', {
      direction: 'horizontal',
      loop: false,
      slidesPerView: 3, 
      spaceBetween: 30,
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: { 0:{slidesPerView:1}, 768:{slidesPerView:2}, 1024:{slidesPerView:3} }
  });

  // Products Slider (agar kerak bo‘lsa)
});
