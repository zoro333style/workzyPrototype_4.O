const COMMISSION = 30;
let filtered = [];

/* ================= WORKER DATA ================= */
// Maine sample ke liye isAvailable property add kar di hai
const workers = [
  // --- NARELA ---
  { name: "Raju", skill: "Labourer", rating: 4.1, price: 450, area: "Narela", phone: "9810000001", age: 22, exp: 2, isAvailable: true },
  { name: "Pintu", skill: "Labourer", rating: 3.8, price: 420, area: "Narela", phone: "9810000002", age: 25, exp: 3, isAvailable: true },
  { name: "Mukesh", skill: "Labourer", rating: 4.4, price: 480, area: "Narela", phone: "9810000003", age: 28, exp: 5, isAvailable: false },
  { name: "Suresh", skill: "Labourer", rating: 4.0, price: 440, area: "Narela", phone: "9810000004", age: 30, exp: 4, isAvailable: true },
  { name: "Kailash", skill: "Labourer", rating: 3.9, price: 430, area: "Narela", phone: "9810000005", age: 35, exp: 6, isAvailable: true },
  { name: "Manoj", skill: "Labourer", rating: 4.2, price: 460, area: "Narela", phone: "9810000006", age: 27, exp: 3, isAvailable: true },
  { name: "Ramesh", skill: "Plumber", rating: 4.5, price: 500, area: "Narela", phone: "9810000007", age: 30, exp: 6, isAvailable: true },
  { name: "Dinesh", skill: "Plumber", rating: 4.1, price: 520, area: "Narela", phone: "9810000008", age: 32, exp: 7, isAvailable: true },
  { name: "Anil", skill: "Plumber", rating: 3.9, price: 490, area: "Narela", phone: "9810000009", age: 29, exp: 4, isAvailable: false },
  { name: "Sunil", skill: "Electrician", rating: 4.2, price: 490, area: "Narela", phone: "9810000010", age: 27, exp: 4, isAvailable: true },
  { name: "Amit", skill: "Electrician", rating: 4.6, price: 550, area: "Narela", phone: "9810000011", age: 32, exp: 7, isAvailable: true },
  { name: "Ravi", skill: "Electrician", rating: 4.0, price: 510, area: "Narela", phone: "9810000012", age: 29, exp: 5, isAvailable: true },
  { name: "Karan", skill: "Carpenter", rating: 4.4, price: 520, area: "Narela", phone: "9810000013", age: 33, exp: 7, isAvailable: true },
  { name: "Vikram", skill: "Carpenter", rating: 4.1, price: 500, area: "Narela", phone: "9810000014", age: 31, exp: 6, isAvailable: true },
  { name: "Ajay", skill: "Carpenter", rating: 4.3, price: 540, area: "Narela", phone: "9810000015", age: 35, exp: 8, isAvailable: false },
  { name: "Imran", skill: "Painter", rating: 4.3, price: 510, area: "Narela", phone: "9810000016", age: 29, exp: 5, isAvailable: true },
  { name: "Salman", skill: "Painter", rating: 4.0, price: 530, area: "Narela", phone: "9810000017", age: 28, exp: 4, isAvailable: true },
  { name: "Aakash", skill: "Painter", rating: 4.2, price: 500, area: "Narela", phone: "9810000018", age: 30, exp: 6, isAvailable: true },
  { name: "Vijay", skill: "Truck Driver", rating: 4.0, price: 300, area: "Narela", phone: "9810000019", age: 35, exp: 8, isAvailable: true },
  { name: "Monty", skill: "Truck Driver", rating: 3.8, price: 320, area: "Narela", phone: "9810000020", age: 37, exp: 10, isAvailable: true },
  { name: "Sanjay", skill: "Truck Driver", rating: 4.1, price: 310, area: "Narela", phone: "9810000021", age: 33, exp: 7, isAvailable: false },

  // --- BORGADH ---
  { name: "Kallu", skill: "Labourer", rating: 3.9, price: 440, area: "Borgadh", phone: "9810000022", age: 24, exp: 3, isAvailable: true },
  { name: "Sonu", skill: "Labourer", rating: 4.2, price: 470, area: "Borgadh", phone: "9810000023", age: 26, exp: 4, isAvailable: true },
  { name: "Deepak", skill: "Labourer", rating: 4.0, price: 460, area: "Borgadh", phone: "9810000024", age: 23, exp: 2, isAvailable: true },
  { name: "Billa", skill: "Labourer", rating: 3.7, price: 410, area: "Borgadh", phone: "9810000025", age: 22, exp: 1, isAvailable: false },
  { name: "Madan", skill: "Labourer", rating: 4.1, price: 450, area: "Borgadh", phone: "9810000026", age: 29, exp: 5, isAvailable: true },
  { name: "Vinod", skill: "Labourer", rating: 4.3, price: 480, area: "Borgadh", phone: "9810000027", age: 31, exp: 6, isAvailable: true },
  { name: "Aslam", skill: "Plumber", rating: 4.2, price: 510, area: "Borgadh", phone: "9810000028", age: 28, exp: 5, isAvailable: true },
  { name: "Guddu", skill: "Plumber", rating: 3.8, price: 490, area: "Borgadh", phone: "9810000029", age: 26, exp: 3, isAvailable: true },
  { name: "Shiva", skill: "Plumber", rating: 4.5, price: 530, area: "Borgadh", phone: "9810000030", age: 34, exp: 8, isAvailable: true },
  { name: "Tinku", skill: "Electrician", rating: 4.1, price: 500, area: "Borgadh", phone: "9810000031", age: 25, exp: 4, isAvailable: true },
  { name: "Bunty", skill: "Electrician", rating: 4.4, price: 540, area: "Borgadh", phone: "9810000032", age: 30, exp: 6, isAvailable: true },
  { name: "Om", skill: "Electrician", rating: 3.9, price: 510, area: "Borgadh", phone: "9810000033", age: 27, exp: 5, isAvailable: false },
  { name: "Raghav", skill: "Carpenter", rating: 4.2, price: 520, area: "Borgadh", phone: "9810000034", age: 32, exp: 7, isAvailable: true },
  { name: "Sita", skill: "Carpenter", rating: 4.5, price: 550, area: "Borgadh", phone: "9810000035", age: 36, exp: 9, isAvailable: true },
  { name: "Radhe", skill: "Carpenter", rating: 3.8, price: 480, area: "Borgadh", phone: "9810000036", age: 28, exp: 4, isAvailable: true },
  { name: "Zaid", skill: "Painter", rating: 4.0, price: 510, area: "Borgadh", phone: "9810000037", age: 26, exp: 4, isAvailable: true },
  { name: "Sahil", skill: "Painter", rating: 4.3, price: 540, area: "Borgadh", phone: "9810000038", age: 30, exp: 6, isAvailable: true },
  { name: "Farooq", skill: "Painter", rating: 4.1, price: 520, area: "Borgadh", phone: "9810000039", age: 33, exp: 7, isAvailable: false },
  { name: "Happy", skill: "Truck Driver", rating: 4.4, price: 350, area: "Borgadh", phone: "9810000040", age: 40, exp: 12, isAvailable: true },
  { name: "Laddi", skill: "Truck Driver", rating: 3.9, price: 320, area: "Borgadh", phone: "9810000041", age: 38, exp: 11, isAvailable: true },
  { name: "Pawan", skill: "Truck Driver", rating: 4.2, price: 330, area: "Borgadh", phone: "9810000042", age: 35, exp: 9, isAvailable: true },

  // --- SONIPAT ---
  { name: "Rohit", skill: "Labourer", rating: 4.3, price: 470, area: "Sonipat", phone: "9810000043", age: 25, exp: 4, isAvailable: true },
  { name: "Sombir", skill: "Labourer", rating: 4.1, price: 450, area: "Sonipat", phone: "9810000044", age: 28, exp: 5, isAvailable: true },
  { name: "Jaideep", skill: "Labourer", rating: 4.5, price: 490, area: "Sonipat", phone: "9810000045", age: 30, exp: 7, isAvailable: true },
  { name: "Vikrant", skill: "Labourer", rating: 3.9, price: 430, area: "Sonipat", phone: "9810000046", age: 26, exp: 3, isAvailable: false },
  { name: "Naveen", skill: "Labourer", rating: 4.2, price: 460, area: "Sonipat", phone: "9810000047", age: 27, exp: 4, isAvailable: true },
  { name: "Hawa Singh", skill: "Labourer", rating: 4.4, price: 480, area: "Sonipat", phone: "9810000048", age: 40, exp: 15, isAvailable: true },
  { name: "Deepu", skill: "Plumber", rating: 4.3, price: 540, area: "Sonipat", phone: "9810000049", age: 31, exp: 8, isAvailable: true },
  { name: "Sunny", skill: "Plumber", rating: 4.1, price: 510, area: "Sonipat", phone: "9810000050", age: 29, exp: 6, isAvailable: true },
  { name: "Monu", skill: "Plumber", rating: 3.7, price: 480, area: "Sonipat", phone: "9810000051", age: 25, exp: 3, isAvailable: false },
  { name: "Parvesh", skill: "Electrician", rating: 4.6, price: 560, area: "Sonipat", phone: "9810000052", age: 33, exp: 9, isAvailable: true },
  { name: "Lalit", skill: "Electrician", rating: 4.2, price: 520, area: "Sonipat", phone: "9810000053", age: 28, exp: 5, isAvailable: true },
  { name: "Jagdish", skill: "Electrician", rating: 4.0, price: 500, area: "Sonipat", phone: "9810000054", age: 45, exp: 20, isAvailable: true },
  { name: "Rajesh", skill: "Carpenter", rating: 4.5, price: 570, area: "Sonipat", phone: "9810000055", age: 35, exp: 10, isAvailable: true },
  { name: "Kuldeep", skill: "Carpenter", rating: 4.2, price: 530, area: "Sonipat", phone: "9810000056", age: 32, exp: 8, isAvailable: true },
  { name: "Sushil", skill: "Carpenter", rating: 3.8, price: 490, area: "Sonipat", phone: "9810000057", age: 30, exp: 6, isAvailable: false },
  { name: "Manjeet", skill: "Painter", rating: 4.4, price: 550, area: "Sonipat", phone: "9810000058", age: 29, exp: 7, isAvailable: true },
  { name: "Sumit", skill: "Painter", rating: 4.1, price: 520, area: "Sonipat", phone: "9810000059", age: 27, exp: 5, isAvailable: true },
  { name: "Satish", skill: "Painter", rating: 3.9, price: 500, area: "Sonipat", phone: "9810000060", age: 31, exp: 6, isAvailable: true },
  { name: "Pardeep", skill: "Truck Driver", rating: 4.7, price: 380, area: "Sonipat", phone: "9810000061", age: 42, exp: 18, isAvailable: true },
  { name: "Balwan", skill: "Truck Driver", rating: 4.0, price: 340, area: "Sonipat", phone: "9810000062", age: 45, exp: 20, isAvailable: true },
  { name: "Jitender", skill: "Truck Driver", rating: 4.3, price: 360, area: "Sonipat", phone: "9810000063", age: 36, exp: 12, isAvailable: false },

  // --- KUNDALI ---
  { name: "Chandan", skill: "Labourer", rating: 4.0, price: 440, area: "Kundali", phone: "9810000064", age: 23, exp: 2, isAvailable: true },
  { name: "Raju Yadav", skill: "Labourer", rating: 4.2, price: 460, area: "Kundali", phone: "9810000065", age: 27, exp: 4, isAvailable: true },
  { name: "Prem", skill: "Labourer", rating: 3.7, price: 410, area: "Kundali", phone: "9810000066", age: 21, exp: 1, isAvailable: true },
  { name: "Vicky", skill: "Labourer", rating: 4.4, price: 480, area: "Kundali", phone: "9810000067", age: 29, exp: 6, isAvailable: false },
  { name: "Ganesh", skill: "Labourer", rating: 4.1, price: 450, area: "Kundali", phone: "9810000068", age: 25, exp: 4, isAvailable: true },
  { name: "Kishore", skill: "Labourer", rating: 3.9, price: 430, area: "Kundali", phone: "9810000069", age: 34, exp: 10, isAvailable: true },
  { name: "Bablu", skill: "Plumber", rating: 4.2, price: 520, area: "Kundali", phone: "9810000070", age: 28, exp: 5, isAvailable: true },
  { name: "Sheru", skill: "Plumber", rating: 4.5, price: 550, area: "Kundali", phone: "9810000071", age: 32, exp: 8, isAvailable: true },
  { name: "Arif", skill: "Plumber", rating: 3.8, price: 490, area: "Kundali", phone: "9810000072", age: 26, exp: 4, isAvailable: true },
  { name: "Zia", skill: "Electrician", rating: 4.3, price: 530, area: "Kundali", phone: "9810000073", age: 29, exp: 7, isAvailable: true },
  { name: "Brijesh", skill: "Electrician", rating: 4.0, price: 510, area: "Kundali", phone: "9810000074", age: 31, exp: 6, isAvailable: true },
  { name: "Laxman", skill: "Electrician", rating: 4.6, price: 570, area: "Kundali", phone: "9810000075", age: 35, exp: 11, isAvailable: false },
  { name: "Yogesh", skill: "Carpenter", rating: 4.1, price: 510, area: "Kundali", phone: "9810000076", age: 27, exp: 5, isAvailable: true },
  { name: "Bhola", skill: "Carpenter", rating: 4.4, price: 540, area: "Kundali", phone: "9810000077", age: 33, exp: 9, isAvailable: true },
  { name: "Damodar", skill: "Carpenter", rating: 3.9, price: 500, area: "Kundali", phone: "9810000078", age: 30, exp: 6, isAvailable: true },
  { name: "Wasim", skill: "Painter", rating: 4.2, price: 530, area: "Kundali", phone: "9810000079", age: 28, exp: 5, isAvailable: true },
  { name: "Nitin", skill: "Painter", rating: 4.5, price: 560, area: "Kundali", phone: "9810000080", age: 32, exp: 8, isAvailable: true },
  { name: "Rahul Jha", skill: "Painter", rating: 4.0, price: 510, area: "Kundali", phone: "9810000081", age: 26, exp: 4, isAvailable: false },
  { name: "Gagandeep", skill: "Truck Driver", rating: 4.3, price: 360, area: "Kundali", phone: "9810000082", age: 38, exp: 14, isAvailable: true },
  { name: "Inder", skill: "Truck Driver", rating: 4.1, price: 340, area: "Kundali", phone: "9810000083", age: 35, exp: 10, isAvailable: true },
  { name: "Gurmeet", skill: "Truck Driver", rating: 3.8, price: 320, area: "Kundali", phone: "9810000084", age: 40, exp: 15, isAvailable: true },

  // --- BAWANA ---
  { name: "Mantu", skill: "Labourer", rating: 4.2, price: 460, area: "Bawana", phone: "9810000085", age: 24, exp: 3, isAvailable: true },
  { name: "Suresh Sahni", skill: "Labourer", rating: 4.0, price: 440, area: "Bawana", phone: "9810000086", age: 28, exp: 5, isAvailable: true },
  { name: "Umesh", skill: "Labourer", rating: 3.8, price: 420, area: "Bawana", phone: "9810000087", age: 22, exp: 2, isAvailable: true },
  { name: "Dharmender", skill: "Labourer", rating: 4.5, price: 490, area: "Bawana", phone: "9810000088", age: 32, exp: 8, isAvailable: false },
  { name: "Ratan", skill: "Labourer", rating: 4.1, price: 450, area: "Bawana", phone: "9810000089", age: 26, exp: 4, isAvailable: true },
  { name: "Lallan", skill: "Labourer", rating: 4.3, price: 470, area: "Bawana", phone: "9810000090", age: 30, exp: 7, isAvailable: true },
  { name: "Harpreet", skill: "Plumber", rating: 4.4, price: 550, area: "Bawana", phone: "9810000091", age: 34, exp: 9, isAvailable: true },
  { name: "Baldev", skill: "Plumber", rating: 4.1, price: 520, area: "Bawana", phone: "9810000092", age: 31, exp: 7, isAvailable: true },
  { name: "Sukhram", skill: "Plumber", rating: 3.9, price: 500, area: "Bawana", phone: "9810000093", age: 29, exp: 5, isAvailable: true },
  { name: "Jasbir", skill: "Electrician", rating: 4.5, price: 560, area: "Bawana", phone: "9810000094", age: 33, exp: 10, isAvailable: true },
  { name: "Rinku", skill: "Electrician", rating: 4.2, price: 530, area: "Bawana", phone: "9810000095", age: 28, exp: 6, isAvailable: true },
  { name: "Satnam", skill: "Electrician", rating: 3.8, price: 490, area: "Bawana", phone: "9810000096", age: 30, exp: 5, isAvailable: false },
  { name: "Hardik", skill: "Carpenter", rating: 4.2, price: 530, area: "Bawana", phone: "9810000097", age: 29, exp: 6, isAvailable: true },
  { name: "Parth", skill: "Carpenter", rating: 4.6, price: 580, area: "Bawana", phone: "9810000098", age: 35, exp: 12, isAvailable: true },
  { name: "Yash", skill: "Carpenter", rating: 4.0, price: 510, area: "Bawana", phone: "9810000099", age: 27, exp: 4, isAvailable: true },
  { name: "Ishaan", skill: "Painter", rating: 4.3, price: 540, area: "Bawana", phone: "9810000100", age: 30, exp: 7, isAvailable: true },
  { name: "Kabir", skill: "Painter", rating: 4.1, price: 520, area: "Bawana", phone: "9810000101", age: 28, exp: 6, isAvailable: true },
  { name: "Arjun Singh", skill: "Painter", rating: 4.5, price: 570, area: "Bawana", phone: "9810000102", age: 36, exp: 11, isAvailable: false },
  { name: "Kaptan", skill: "Truck Driver", rating: 4.2, price: 350, area: "Bawana", phone: "9810000103", age: 44, exp: 20, isAvailable: true },
  { name: "Sube Singh", skill: "Truck Driver", rating: 4.0, price: 330, area: "Bawana", phone: "9810000104", age: 46, exp: 22, isAvailable: true },
  { name: "Pale", skill: "Truck Driver", rating: 3.7, price: 310, area: "Bawana", phone: "9810000105", age: 42, exp: 18, isAvailable: true }
];
/* ================= FIND WORKERS ================= */
function findWorkers() {
  const service = document.getElementById("service").value;
  const area = document.getElementById("area").value;
  const results = document.getElementById("results");

  if (!service || !area) {
    alert("Please select both service and area");
    return;
  }

  filtered = workers.filter(w => w.skill === service && w.area === area);
  results.innerHTML = "";

  if (filtered.length === 0) {
    results.innerHTML = "<h3 style='text-align:center;'>No workers found</h3>";
    return;
  }

  filtered.sort((a,b) => b.rating - a.rating);

  filtered.forEach((w, index) => {
    let total = w.price + COMMISSION;
    
    results.innerHTML += `
      <div class="worker" onclick="openPopup(${index})">
        <b>${w.name}</b>
        <p>⭐ ${w.rating}</p>
        <p>${w.skill}</p>
        <p style="color:${w.isAvailable ? 'green' : 'red'}">${w.isAvailable ? 'Available' : 'Busy'}</p>
        <p class="price">₹${total}</p>
        <button onclick="event.stopPropagation(); confirmBooking('${w.name}', '${w.phone}')" 
          ${!w.isAvailable ? 'disabled' : ''}>
          ${w.isAvailable ? 'Book Now' : 'Busy'}
        </button>
      </div>
    `;
  });
}

/* ================= POPUP LOGIC ================= */
function openPopup(index){
  const w = filtered[index];

  // BUG FIX: Agar worker busy hai toh popup nahi khulega
  if (!w.isAvailable) {
    alert(w.name + " is currently busy and cannot be booked.");
    return;
  }

  const popup = document.getElementById("popup");
  const content = document.getElementById("popupContent");
  const color = getColor(w.name);

  content.innerHTML = `
    <div class="popup-card">
      <div class="close-btn" onclick="closePopup()">✖</div>
      <div class="avatar" style="background:${color}">${w.name[0]}</div>
      <h2>${w.name}</h2>
      <p class="skill">${w.skill}</p>
      <div class="info">
        <span>⭐ ${w.rating}</span>
        <span>Age: ${w.age}</span>
        <span>${w.exp} yrs exp</span>
      </div>
      <div class="price-box">₹${w.price + COMMISSION}</div>
      <button class="book-btn" onclick="confirmBooking('${w.name}','${w.phone}')">
        Confirm Booking
      </button>
    </div>
  `;
  popup.style.display = "flex";
}

function closePopup(){
  document.getElementById("popup").style.display = "none";
}

function confirmBooking(name, phone){
  alert("Booking Request Sent! " + name + " will contact you at " + phone);
  closePopup();
}

function getColor(name){
  const colors = ["#6366f1","#3b82f6","#10b981","#f59e0b","#ef4444","#8b5cf6"];
  return colors[name.charCodeAt(0) % colors.length];
}

window.onclick = function(event) {
  let popup = document.getElementById("popup");
  if (event.target == popup) closePopup();
}
function confirmBooking(name, phone) {
  // Booking details ko temporary save kar rahe hain taaki naye page par dikha sakein
  localStorage.setItem("currentWorker", name);
  localStorage.setItem("workerPhone", phone);
  
  // Naye status page par redirect karna
  window.location.href = "booking.html";
}
// Function to handle smooth page change
function navigateTo(url) {
    document.body.classList.add('fade-out'); // Current page ko dhundhla karo
    setTimeout(() => {
        window.location.href = url; // Thodi der baad naya page kholo
    }, 400); // 400ms ka gap transitions ke liye perfect hai
}