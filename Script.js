let change = document.getElementById("change");

function changeText(){
     document.getElementById("text").innerHTML="Welcom lets go";
     setTimeout(()=>{
        window.location.href = "product.html";
     },2000);
     
}


let name = document.getElementById("name");
let email = document.getElementById("email");

 function togglePw() {
   const pw = document.getElementById('login-pw');
     pw.type = pw.type === 'password' ? 'text' : 'password';
    }
 
     const ADMIN_EMAIL    = 'admin@autoelite.com';
     const ADMIN_PASSWORD = 'admin123';

     function doLogin() {
       const email = document.getElementById('login-email').value.trim();
         const pw = document.getElementById('login-pw').value.trim();
         const err = document.getElementById('login-error');

         if (!email || !pw) {
                err.style.display = 'block';
                const modal = document.getElementById('login-modal');
                modal.classList.remove('shake');
                void modal.offsetWidth;
                modal.classList.add('shake');
                return;
            }

           
            if (email === ADMIN_EMAIL && pw === ADMIN_PASSWORD) {
                sessionStorage.setItem('userRole', 'admin');
            } else {
                sessionStorage.setItem('userRole', 'user');
            }
            sessionStorage.setItem('userEmail', email);

          
            const overlay = document.getElementById('login-overlay');
            const modal = document.getElementById('login-modal');
            modal.classList.add('modal-exit');

            setTimeout(() => {
                overlay.style.display = 'none';
                const toast = document.getElementById('login-toast');
                toast.classList.add('toast-show');
                setTimeout(() => toast.classList.remove('toast-show'), 3200);
                document.body.classList.add('page-revealed');
            }, 380);
        }
 



  window.addEventListener('DOMContentLoaded', () => {
    const toast = document.getElementById('login-success-toast');
    const shown = sessionStorage.getItem('loginToastShown');
    if (!shown) {
      setTimeout(() => {
        toast.classList.add('show');
        sessionStorage.setItem('loginToastShown', '1');
        setTimeout(() => toast.classList.remove('show'), 3800);
      }, 400);
    }
  });


 

const cars = {
  bmw: {
    name: "BMW M5 F90",
    type: "Luxury Sedan",
    price: "$50,000",
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900&q=80",
    badge: "Premium",
    specs: {
      "Engine": "4.4L V8 BiTurbo",
      "Horsepower": "600 HP",
      "0–100 km/h": "3.4 seconds",
      "Top Speed": "305 km/h",
      "Transmission": "8-Speed Auto",
      "Drive": "AWD xDrive"
    },
    pros: ["Extraordinary performance", "Luxurious interior", "AWD stability", "Advanced tech package"],
    cons: ["High maintenance cost", "Heavy fuel consumption", "Expensive spare parts"],
    description: "The BMW M5 F90 is the pinnacle of performance sedans. With its twin-turbocharged V8 engine producing 600 horsepower, it delivers supercar levels of acceleration while maintaining the everyday comfort of a luxury family car. The M xDrive all-wheel-drive system provides incredible grip in all conditions, while the active chassis keeps the ride refined unless you want to unleash the beast."
  },
  audi: {
    name: "Audi S7",
    type: "Executive Sportback",
    price: "$45,000",
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=900&q=80",
    badge: "Sport",
    specs: {
      "Engine": "2.9L V6 BiTurbo",
      "Horsepower": "450 HP",
      "0–100 km/h": "4.1 seconds",
      "Top Speed": "250 km/h",
      "Transmission": "8-Speed Tiptronic",
      "Drive": "Quattro AWD"
    },
    pros: ["Sleek aerodynamic design", "Quattro traction", "Premium Bang & Olufsen sound", "Spacious boot"],
    cons: ["Less engaging than rivals", "MMI can be complex", "High dealer costs"],
    description: "The Audi S7 Sportback combines the elegance of a fastback coupe with the practicality of a five-door. Its biturbo V6 delivers smooth yet potent performance, and the Quattro all-wheel-drive system ensures confident handling in all weather. The cabin is a showcase of Audi's digital-first philosophy, featuring a dual-screen MMI touch system and premium materials throughout."
  },
  toyota: {
    name: "Toyota Land Cruiser",
    type: "All-Terrain SUV",
    price: "$30,000",
    img: "https://images.unsplash.com/photo-1594950522408-fd34ea6b9bb4?w=900&q=80",
    badge: "Off-Road",
    specs: {
      "Engine": "3.5L V6 Twin Turbo",
      "Horsepower": "409 HP",
      "0–100 km/h": "6.7 seconds",
      "Top Speed": "210 km/h",
      "Transmission": "10-Speed Auto",
      "Drive": "4WD with Locking Diff"
    },
    pros: ["Legendary reliability", "Best-in-class off-road", "Massive towing capacity", "Retains value"],
    cons: ["Thirsty engine", "Less sporty on-road", "Premium price for spec"],
    description: "The Toyota Land Cruiser is the world's most trusted off-road vehicle. Born from decades of extreme-condition testing across deserts, mountains and jungles, it offers unmatched durability and capability. The 300 Series brings a modern twin-turbo V6 powertrain without sacrificing any of the legendary toughness. A true expedition machine."
  },
  mercedes: {
    name: "Mercedes-AMG GT",
    type: "High-Performance Supercar",
    price: "$60,000",
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=900&q=80",
    badge: "Supercar",
    specs: {
      "Engine": "4.0L V8 BiTurbo",
      "Horsepower": "523 HP",
      "0–100 km/h": "3.7 seconds",
      "Top Speed": "318 km/h",
      "Transmission": "7-Speed DCT",
      "Drive": "RWD"
    },
    pros: ["Jaw-dropping design", "Track-level performance", "Iconic exhaust note", "AMG handling"],
    cons: ["Firm ride quality", "Limited rear space", "High running costs"],
    description: "The Mercedes-AMG GT is a genuine supercar built in Stuttgart. Its hand-built 4.0-litre biturbo V8 screams to a 318 km/h top speed, while the transaxle layout gives near-perfect 47:53 front-rear weight distribution. Whether attacking a mountain pass or arriving at a gala, the AMG GT commands attention through engineering excellence and pure visual drama."
  },
  kia: {
    name: "Kia Sportage NQ5",
    type: "Family Crossover SUV",
    price: "$80,000",
    img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=900&q=80",
    badge: "Family",
    specs: {
      "Engine": "1.6L Turbo Hybrid",
      "Horsepower": "230 HP",
      "0–100 km/h": "7.8 seconds",
      "Top Speed": "195 km/h",
      "Transmission": "6-Speed DCT",
      "Drive": "AWD"
    },
    pros: ["Striking bold design", "Spacious 5-seat cabin", "Long warranty", "Efficient hybrid"],
    cons: ["Infotainment learning curve", "Rear headroom could be better", "Limited sport feel"],
    description: "The fifth-generation Kia Sportage is one of the most visually distinctive SUVs on sale today. Its 'Opposites United' design philosophy creates a sculptured, futuristic exterior that stands apart in crowded car parks. Inside, the panoramic curved display dominates the cabin, while the hybrid powertrain keeps fuel costs sensible for family duties."
  },
  porsche: {
    name: "Porsche 911 Carrera",
    type: "Iconic Sports Car",
    price: "$120,000",
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=900&q=80",
    badge: "Icon",
    specs: {
      "Engine": "3.0L Flat-6 Turbo",
      "Horsepower": "385 HP",
      "0–100 km/h": "4.2 seconds",
      "Top Speed": "293 km/h",
      "Transmission": "8-Speed PDK",
      "Drive": "RWD / AWD"
    },
    pros: ["Timeless design", "Best driver's car ever", "Daily driveable", "Exceptional PDK gearbox"],
    cons: ["Small rear seats", "Options inflate price steeply", "Conservative evolution"],
    description: "For over 60 years the Porsche 911 has defined what a sports car should be. The rear-engine layout gives it a unique character no competitor can replicate. The latest 992-generation 911 brings modern technology without losing an ounce of driver engagement. It is simultaneously a masterpiece of engineering and an enduring cultural icon."
  },
  lamborghini: {
    name: "Lamborghini Urus",
    type: "Super SUV",
    price: "$220,000",
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=900&q=80",
    badge: "Hyper",
    specs: {
      "Engine": "4.0L V8 BiTurbo",
      "Horsepower": "650 HP",
      "0–100 km/h": "3.6 seconds",
      "Top Speed": "305 km/h",
      "Transmission": "8-Speed Torque Converter",
      "Drive": "AWD"
    },
    pros: ["Supercar performance in SUV", "Dramatic Italian styling", "Practical daily use", "Insane sound"],
    cons: ["Extremely expensive", "Very high running costs", "Too wide for some cities"],
    description: "The Lamborghini Urus rewrote the rules for what a super SUV can be. With 650 horsepower and a 3.6-second 0-100 sprint, it outperforms most sports cars while carrying five people and their luggage. The interior blends fighter-jet drama with genuine luxury. It is the most outrageous yet practical Lamborghini ever built."
  },
  range: {
    name: "Range Rover Sport",
    type: "Luxury Off-Roader",
    price: "$95,000",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=80",
    badge: "Luxury 4x4",
    specs: {
      "Engine": "3.0L Inline-6 Mild Hybrid",
      "Horsepower": "395 HP",
      "0–100 km/h": "5.8 seconds",
      "Top Speed": "225 km/h",
      "Transmission": "8-Speed Auto",
      "Drive": "AWD with Terrain Response"
    },
    pros: ["Effortless on and off road", "Sumptuous interior", "Commanding road presence", "Advanced tech"],
    cons: ["Reliability concerns historically", "Expensive servicing", "Poor fuel economy"],
    description: "The Range Rover Sport occupies a unique space: a vehicle genuinely capable of wading through rivers and scaling mountains, yet equally at home outside a five-star hotel. The latest generation brings a cleaner, more sophisticated design alongside Land Rover's most advanced technology yet, including a 48V mild-hybrid system for improved efficiency."
  },
  ferrari: {
    name: "Ferrari F8 Tributo",
    type: "Italian Supercar",
    price: "$280,000",
    img: "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=900&q=80",
    badge: "Supercar",
    specs: {
      "Engine": "3.9L V8 BiTurbo",
      "Horsepower": "710 HP",
      "0–100 km/h": "2.9 seconds",
      "Top Speed": "340 km/h",
      "Transmission": "7-Speed Dual Clutch",
      "Drive": "RWD"
    },
    pros: ["Thrilling 2.9s launch", "Spine-tingling V8 sound", "Maranello craftsmanship", "Racing DNA"],
    cons: ["Impractical for daily use", "Extreme price", "Dealer waiting lists"],
    description: "The Ferrari F8 Tributo honours the most powerful V8 in Ferrari history before the transition to electrification. Named in tribute to the acclaimed twin-turbo V8 engine family, it delivers 710 horsepower with a soundtrack that raises the hairs on the back of your neck. Every surface, every detail, every curve is shaped by decades of Formula 1 and endurance racing heritage."
  },
  tesla: {
    name: "Tesla Model S Plaid",
    type: "Electric Performance Sedan",
    price: "$75,000",
    img: "https://images.unsplash.com/photo-1536700503339-1e4b06520771?w=900&q=80",
    badge: "Electric",
    specs: {
      "Motor": "Tri-Motor Electric",
      "Horsepower": "1,020 HP",
      "0–100 km/h": "2.1 seconds",
      "Range": "637 km WLTP",
      "Transmission": "Single Speed",
      "Drive": "AWD"
    },
    pros: ["Fastest production sedan ever", "637 km real-world range", "Over-the-air updates", "Zero emissions"],
    cons: ["Software bugs possible", "No traditional service network", "Spartan interior feel"],
    description: "The Tesla Model S Plaid is the fastest accelerating production car ever made, reaching 100 km/h in a barely believable 2.1 seconds. Three electric motors produce over 1,020 horsepower silently and instantly. Inside, a 17-inch horizontal touchscreen controls nearly every function. It represents the most complete argument yet for the electric future."
  }
};
 
const params = new URLSearchParams(window.location.search);
const key = params.get('car') || 'bmw';
const car = cars[key] || cars.bmw;
 
// Store selected car for contact page
localStorage.setItem('selectedCar', JSON.stringify({ name: car.name, price: car.price }));
 
// Render detail
const wrapper = document.getElementById('detail-wrapper');
const specsHTML = Object.entries(car.specs).map(([k, v]) => `
  <div class="spec-item">
    <div class="spec-label">${k}</div>
    <div class="spec-value">${v}</div>
  </div>
`).join('');
 
const prosHTML = car.pros.map(p => `<li>${p}</li>`).join('');
const consHTML = car.cons.map(c => `<li>${c}</li>`).join('');
 
wrapper.innerHTML = `
  <div class="img-col">
    <img class="main-img" src="${car.img}" alt="${car.name}">
    <div class="img-overlay"></div>
    <span class="badge">${car.badge}</span>
  </div>
  <div class="info-col">
    <h1 class="car-name">${car.name}</h1>
    <span class="car-type-tag">${car.type}</span>
    <div class="price-tag">${car.price}</div>
    <div class="specs-grid">${specsHTML}</div>
    <div class="pros-cons">
      <div class="pros">
        <h4>✦ Pros</h4>
        <ul>${prosHTML}</ul>
      </div>
      <div class="cons">
        <h4>✦ Cons</h4>
        <ul>${consHTML}</ul>
      </div>
    </div>
    <a class="add-btn" href="contact.html?car=${key}">ADD TO ORDER →</a>
  </div>
`;
 
document.getElementById('desc-section').innerHTML = `
  <h2>About This Car</h2>
  <p>${car.description}</p>
`;
 
document.title = car.name + ' – AutoElite';

  


