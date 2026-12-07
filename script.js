const hotels = [
  { id:1, name:"Vindhu - Traditional Telugu Kitchen", location:"Hanamkonda", type:"Family", budget:"medium", price:"₹700 for 2", rating:4.5, cuisine:"Telugu Meals, Biryani, Kebabs", famous:"Telugu Meals, Gongura Chicken Biryani", address:"6-1-120, Central Complex, Opp. New Bus Stand, Hanamkonda, Warangal 506001", timing:"11:00 AM - 11:00 PM (All Days)", phone:"+91 93902 87511", img:"images/vindhu.jpg" },
  { id:2, name:"Suprabha Hotel", location:"Hanamkonda", type:"3 Star", budget:"high", price:"₹1200 for 2", rating:4.4, cuisine:"North Indian, Chinese", famous:"Special Chicken Biryani, Tangdi Kebab", address:"House 1-8-540/2, Nakkalagutta, Hanamkonda, Warangal", timing:"11:00 AM - 11:00 PM", phone:"+91 93461 87088", img:"images/suprabha.jpg" },
  { id:3, name:"Green Bawarchi Restaurant", location:"Hanamkonda", type:"Normal", budget:"medium", price:"₹600 for 2", rating:4.2, cuisine:"Indian, Chinese, North Indian", famous:"Biryani, Veg & Non-Veg", address:"Chowrasta, Hanamkonda, Warangal 506001", timing:"11:00 AM - 10:30 PM", phone:"Google lo chudu", img:"images/bawarchi.jpg" },
  { id:4, name:"Sri Geetha Bhavan - Udipi Veg", location:"Hanamkonda", type:"Normal", budget:"low", price:"₹300 for 2", rating:4.3, cuisine:"Pure Veg, South Indian", famous:"Dosa, Idli, Veg Meals, Filter Coffee", address:"Beside Raymond Showroom, Chowrasta, Hanamkonda 506001", timing:"7:00 AM - 10:00 PM", phone:"Google lo chudu", img:"images/geetha.png" },
  { id:5, name:"Platform 65 - Train Theme Restaurant", location:"Hanamkonda", type:"Family", budget:"medium", price:"₹800 for 2", rating:4.6, cuisine:"Indian, South Indian", famous:"Train lo food vastundi, Biryani", address:"2nd Floor, Manikanta Gateway, NIT Road, Waddepally, Hanamkonda 506004", timing:"11:30 AM - 10:30 PM", phone:"Google lo chudu", img:"images/platform65.jpg" },
  { id:6, name:"Aranyam - Jungle Theme Restaurant", location:"Hanamkonda", type:"5 Star", budget:"high", price:"₹1000 for 2", rating:4.4, cuisine:"North Indian, Chinese", famous:"Jungle Theme, Family Dining", address:"House 1-8-59, Fox Hills, Near Water Tank Main Road, Hanamkonda", timing:"11:30 AM - 11:00 PM", phone:"+91 73309 62111", img:"images/aranyam.jpg" },
  { id:7, name:"Kritunga Restaurant", location:"Hanamkonda", type:"Family", budget:"medium", price:"₹700 for 2", rating:4.1, cuisine:"Telangana, Andhra", famous:"Telangana Thali, Rayalaseema Ruchulu", address:"Subedari, Hanamkonda, Warangal 506001", timing:"11:00 AM - 10:30 PM", phone:"Google lo chudu", img:"images/kritunga.jpg" },
  { id:8, name:"Hotel Haritha Kakatiya", location:"Hanamkonda", type:"3 Star", budget:"high", price:"₹900 for 2", rating:4.0, cuisine:"South Indian, North Indian, Chinese", famous:"Telangana Thali, Clean Family Dining", address:"Near Public Gardens, Hanamkonda, Warangal", timing:"7:00 AM - 11:00 PM", phone:"Telangana Tourism", img:"images/haritha.jpg" },
  { id:9, name:"Kimaaya Restaurant", location:"Hanamkonda", type:"Family", budget:"high", price:"₹900 for 2", rating:4.2, cuisine:"Multi-Cuisine", famous:"Biryani, Starters", address:"KLN Reddy Colony, Hanamkonda, Warangal 506001", timing:"11:00 AM - 11:00 PM", phone:"Google lo chudu", img:"images/kimaaya.jpg" },
  { id:10, name:"Red Bucket Biryani", location:"Madikonda", type:"Normal", budget:"low", price:"₹350 for 2", rating:4.1, cuisine:"Biryani, Fast Food", famous:"Chicken Biryani Bucket", address:"Madikonda, Kazipet Road, Warangal", timing:"12:00 PM - 10:00 PM", phone:"Google lo chudu", img:"images/redbucket.jpg" },
  { id:11, name:"Master Bucket Biryani", location:"Madikonda", type:"Normal", budget:"low", price:"₹300 for 2", rating:4.3, cuisine:"Biryani", famous:"Bucket Biryani", address:"Madikonda, Kazipet, Hanamkonda, Warangal", timing:"12:00 PM - 10:00 PM", phone:"Google lo chudu", img:"images/masterbucket.jpg" },
  { id:12, name:"Hotel Ashoka", location:"Warangal", type:"3 Star", budget:"medium", price:"₹800 for 2", rating:4.0, cuisine:"South Indian, North Indian", famous:"South Indian Meals, Biryani", address:"Main Road, Warangal, Telangana", timing:"7:00 AM - 11:00 PM", phone:"Google lo chudu", img:"images/ashoka.jpg" },
  { id:13, name:"Almas Biryani", location:"Warangal", type:"Normal", budget:"low", price:"₹350 for 2", rating:4.3, cuisine:"Biryani, Hyderabadi", famous:"Hyderabadi Dum Biryani", address:"Subedari, Warangal, Telangana", timing:"11:00 AM - 10:30 PM", phone:"Google lo chudu", img:"images/almas.jpg" },
  { id:14, name:"Haaraa Restaurant", location:"Kazipet", type:"Normal", budget:"medium", price:"₹600 for 2", rating:3.8, cuisine:"Multi-Cuisine", famous:"Biryani, Curries", address:"Rahamatnagar, Kazipet, Warangal 506004", timing:"11:00 AM - 10:30 PM", phone:"Google lo chudu", img:"images/haaraa.jpg" },
  { id:15, name:"Peacock Fast Food", location:"Kazipet", type:"Normal", budget:"low", price:"₹300 for 2", rating:4.1, cuisine:"Fast Food, Biryani", famous:"Fast Food, Shawarma", address:"Hanamkonda - Kazipet Road, Warangal", timing:"11:00 AM - 11:00 PM", phone:"Google lo chudu", img:"images/peacock.jpg" },
  { id:16, name:"The Oterra Warangal", location:"Warangal", type:"5 Star", budget:"premium", price:"₹2000+ for 2", rating:4.5, cuisine:"Multi-Cuisine, Luxury", famous:"Luxury Dining, Swimming Pool, Buffet", address:"Warangal - Hyderabad Road, Warangal", timing:"7:00 AM - 11:30 PM", phone:"Google lo chudu", img:"images/oterra.jpg" },
];

function render() {
  let loc = document.getElementById("locationFilter").value;
  let bud = document.getElementById("budgetFilter").value;
  let typ = document.getElementById("typeFilter").value;
  let search = document.getElementById("searchInput").value.toLowerCase();

  let filtered = hotels.filter(h => {
    return (loc === "All" || h.location === loc) &&
           (bud === "All" || h.budget === bud) &&
           (typ === "All" || h.type === typ) &&
           (h.name.toLowerCase().includes(search) || h.famous.toLowerCase().includes(search) || h.cuisine.toLowerCase().includes(search));
  });

  document.getElementById("count").innerText = filtered.length;
  let box = document.getElementById("hotelList");
  box.innerHTML = "";
  if (filtered.length === 0) { box.innerHTML = "<p style='text-align:center;grid-column:1/-1'>No hotels found for this filter. Filter marchu.</p>"; return; }

  filtered.forEach(h => {
    box.innerHTML += `
    <div class="hotel-card" onclick="showDetails(${h.id})">
      <img src="${h.img}" onerror="this.src='https://via.placeholder.com/400x200?text=${encodeURIComponent(h.name)}'">
      <div class="hotel-info">
        <h3>${h.name}</h3>
        <span class="badge orange">⭐ ${h.rating}</span>
        <span class="badge green">${h.location}</span>
        <span class="badge blue">${h.type}</span>
        <span class="badge purple">${h.price}</span>
        <p>🍛 ${h.famous}</p>
        <p>📍 ${h.address.slice(0,60)}...</p>
        <p>🕒 ${h.timing}</p>
        <button class="view-btn">View Full Details →</button>
      </div>
    </div>`;
  });
}

function showDetails(id) {
  let h = hotels.find(x => x.id === id);
  document.getElementById("popupContent").innerHTML = `
    <img src="${h.img}" onerror="this.src='https://via.placeholder.com/600x300?text=${encodeURIComponent(h.name)}'">
    <h2>${h.name}</h2>
    <p>⭐ Rating: <b>${h.rating} / 5</b> | 📍 Location: <b>${h.location}</b></p>
    <p>🏨 Type: <b>${h.type}</b> | 💰 Price: <b>${h.price}</b></p>
    <p>🍽️ Cuisine: ${h.cuisine}</p>
    <p>🔥 Famous For: <b>${h.famous}</b></p>
    <p>📍 Full Address: ${h.address}</p>
    <p>🕒 Timings: ${h.timing}</p>
    <p>📞 Phone: ${h.phone}</p>
    <a class="map-btn" target="_blank" href="https://www.google.com/maps/search/${encodeURIComponent(h.name + ' ' + h.address)}">📍 Get Directions in Google Maps</a>
  `;
  document.getElementById("popup").classList.remove("popup-hidden");
  document.getElementById("popup").style.display = "flex";
}
function closePopup() {
  document.getElementById("popup").classList.add("popup-hidden");
  document.getElementById("popup").style.display = "none";
}
render();