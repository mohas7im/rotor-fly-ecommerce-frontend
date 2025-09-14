const categories = [ "Best Selling", "New Arrival", "Pro Pick"];

const products = [
  {
    name: "Mavic 5 Plus Pro",
    price: "$1200",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Phantom X Elite",
    price: "$1450",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Sky Ranger V2",
    price: "$1350",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroZoom 360",
    price: "$1280",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Falcon Eye 4K",
    price: "$1400",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneX Pro Max",
    price: "$1320",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Master S",
    price: "$1250",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CineFlyer Ultra",
    price: "$1500",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Survey Hawk Lite",
    price: "$1190",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Stealth Drone X",
    price: "$1420",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ZoomPro V6",
    price: "$1300",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AgriScout 300",
    price: "$1380",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroScan Mini",
    price: "$1175",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "RacePro Velocity",
    price: "$1550",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SkyZoomer HD",
    price: "$1265",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CloudEye Vision",
    price: "$1290",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ProGlide 12K",
    price: "$1480",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneHub Phantom",
    price: "$1360",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Vision Air",
    price: "$1345",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "TrailBlazer 2.0",
    price: "$1240",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Vortex Pro Cam",
    price: "$1205",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "MotionX FPV",
    price: "$1225",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroMaster Z",
    price: "$1330",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "PilotZone Ultra",
    price: "$1275",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SurveyMax HD",
    price: "$1399",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Mavic 5 Plus Pro",
    price: "$1200",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Phantom X Elite",
    price: "$1450",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Sky Ranger V2",
    price: "$1350",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroZoom 360",
    price: "$1280",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Falcon Eye 4K",
    price: "$1400",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneX Pro Max",
    price: "$1320",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Master S",
    price: "$1250",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CineFlyer Ultra",
    price: "$1500",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Survey Hawk Lite",
    price: "$1190",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Stealth Drone X",
    price: "$1420",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ZoomPro V6",
    price: "$1300",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AgriScout 300",
    price: "$1380",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroScan Mini",
    price: "$1175",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "RacePro Velocity",
    price: "$1550",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SkyZoomer HD",
    price: "$1265",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CloudEye Vision",
    price: "$1290",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ProGlide 12K",
    price: "$1480",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneHub Phantom",
    price: "$1360",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Vision Air",
    price: "$1345",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "TrailBlazer 2.0",
    price: "$1240",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Vortex Pro Cam",
    price: "$1205",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "MotionX FPV",
    price: "$1225",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroMaster Z",
    price: "$1330",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "PilotZone Ultra",
    price: "$1275",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SurveyMax HD",
    price: "$1399",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Mavic 5 Plus Pro",
    price: "$1200",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Phantom X Elite",
    price: "$1450",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Sky Ranger V2",
    price: "$1350",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroZoom 360",
    price: "$1280",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Falcon Eye 4K",
    price: "$1400",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneX Pro Max",
    price: "$1320",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Master S",
    price: "$1250",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CineFlyer Ultra",
    price: "$1500",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Survey Hawk Lite",
    price: "$1190",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Stealth Drone X",
    price: "$1420",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ZoomPro V6",
    price: "$1300",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AgriScout 300",
    price: "$1380",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroScan Mini",
    price: "$1175",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "RacePro Velocity",
    price: "$1550",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SkyZoomer HD",
    price: "$1265",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CloudEye Vision",
    price: "$1290",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ProGlide 12K",
    price: "$1480",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneHub Phantom",
    price: "$1360",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Vision Air",
    price: "$1345",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "TrailBlazer 2.0",
    price: "$1240",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Vortex Pro Cam",
    price: "$1205",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "MotionX FPV",
    price: "$1225",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroMaster Z",
    price: "$1330",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "PilotZone Ultra",
    price: "$1275",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SurveyMax HD",
    price: "$1399",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Mavic 5 Plus Pro",
    price: "$1200",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Phantom X Elite",
    price: "$1450",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Sky Ranger V2",
    price: "$1350",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroZoom 360",
    price: "$1280",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Falcon Eye 4K",
    price: "$1400",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneX Pro Max",
    price: "$1320",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Master S",
    price: "$1250",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CineFlyer Ultra",
    price: "$1500",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Survey Hawk Lite",
    price: "$1190",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Stealth Drone X",
    price: "$1420",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ZoomPro V6",
    price: "$1300",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AgriScout 300",
    price: "$1380",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroScan Mini",
    price: "$1175",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "RacePro Velocity",
    price: "$1550",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SkyZoomer HD",
    price: "$1265",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CloudEye Vision",
    price: "$1290",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ProGlide 12K",
    price: "$1480",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneHub Phantom",
    price: "$1360",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Vision Air",
    price: "$1345",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "TrailBlazer 2.0",
    price: "$1240",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Vortex Pro Cam",
    price: "$1205",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "MotionX FPV",
    price: "$1225",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroMaster Z",
    price: "$1330",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "PilotZone Ultra",
    price: "$1275",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SurveyMax HD",
    price: "$1399",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Mavic 5 Plus Pro",
    price: "$1200",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Phantom X Elite",
    price: "$1450",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Sky Ranger V2",
    price: "$1350",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroZoom 360",
    price: "$1280",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Falcon Eye 4K",
    price: "$1400",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneX Pro Max",
    price: "$1320",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Master S",
    price: "$1250",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CineFlyer Ultra",
    price: "$1500",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Survey Hawk Lite",
    price: "$1190",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Stealth Drone X",
    price: "$1420",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ZoomPro V6",
    price: "$1300",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AgriScout 300",
    price: "$1380",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroScan Mini",
    price: "$1175",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "RacePro Velocity",
    price: "$1550",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SkyZoomer HD",
    price: "$1265",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "CloudEye Vision",
    price: "$1290",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "ProGlide 12K",
    price: "$1480",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "DroneHub Phantom",
    price: "$1360",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Rotor Vision Air",
    price: "$1345",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "TrailBlazer 2.0",
    price: "$1240",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "Vortex Pro Cam",
    price: "$1205",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "MotionX FPV",
    price: "$1225",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "AeroMaster Z",
    price: "$1330",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "PilotZone Ultra",
    price: "$1275",
    image: "/assets/images/product-page/drone-1.png",
  },
  {
    name: "SurveyMax HD",
    price: "$1399",
    image: "/assets/images/product-page/drone-1.png",
  },
].map((product) => ({
  ...product,
  category: categories[Math.floor(Math.random() * categories.length)],
}));
let productFiltered=[...products];

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.toLowerCase().trim();

  if (searchTerm === "") {
 
    productFiltered = [...products];
  } else {

    productFiltered = products.filter((item) =>
      item.name.toLowerCase().includes(searchTerm)
 
    );
  }

  currentPage = 1;
  renderPage();
});




const productItem = document.getElementById("productItem");



function productsByCategory(category) {
  if (category === "All") {
    productFiltered = [...products];
  } else {
    productFiltered = products.filter(item => item.category === category);
  }
  currentPage = 1; 
  renderPage();
}

let currentPage = 1;
let itemsPerPage = 8; 

function renderPage() {
  let startIndex = (currentPage - 1) * itemsPerPage;
  let endIndex = startIndex + itemsPerPage;
  const pageItems = productFiltered.slice(startIndex, endIndex);

  productItem.innerHTML = "";
  pageItems.forEach((item) => {
    const col = document.createElement("div");
    col.className = "col";

    col.innerHTML = `
      <div class="card product-card" style="width: 18rem">
        <div class="stock-wishlist">
          <p class="mb-0">In Stock</p>
          <span id="wishlist" onclick="wishlist(this)"><i class="bi bi-heart"></i></span>
        </div>
        <img src="${item.image}" class="card-img-top" alt="..." />
        <div class="card-body">
          <h5 class="card-title small-text">${item.name}</h5>
          <p class="card-text grey-text small-text">12k camera 5hrs-flight</p>
          <div class="card-bottom">
            <span class="small-text">${item.price}</span>
            <button class="card-bottom-button">Add to cart</button>
          </div>
        </div>
      </div>
    `;
    productItem.appendChild(col);
  });

  // updatePaginationButtons();
}

// 


document.getElementById("prevBtn").onclick = () => {
  if (currentPage > 1) {
    currentPage--;
    renderPage();
  }
};

document.getElementById("nextBtn").onclick = () => {
  const totalPages = Math.ceil(productFiltered.length / itemsPerPage);
  if (currentPage < totalPages) {
    currentPage++;
    renderPage();
  }
};


 renderPage();

