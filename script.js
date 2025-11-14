// Crop recommendation logic
document.getElementById("recommend-btn").addEventListener("click", () => {
  const soil = document.getElementById("soil").value;
  const temperature = Number(document.getElementById("temperature").value);
  const rainfall = Number(document.getElementById("rainfall").value);
  const season = document.getElementById("season").value;

  let crops = [];

  if (soil && temperature && rainfall && season) {
    if (soil === "alluvial" && season === "monsoon") crops.push("Rice", "Sugarcane", "Jute");
    if (soil === "black" && season === "summer") crops.push("Cotton", "Soybean", "Millets");
    if (soil === "red" && season === "winter") crops.push("Wheat", "Pulses", "Potato");
    if (soil === "laterite") crops.push("Tea", "Coffee", "Cashew");
    if (soil === "arid") crops.push("Bajra", "Jowar", "Sesame");

    if (crops.length === 0) crops.push("No specific crops found for this combination.");
  } else {
    crops.push("Please fill all fields to get a recommendation.");
  }

  document.getElementById("crop-list").innerHTML = crops.map(c => `<li>${c}</li>`).join("");
});

// Chatbot logic
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");
const micBtn = document.getElementById("mic-btn");

sendBtn.addEventListener("click", sendMessage);
userInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") sendMessage();
});

function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;
  appendMessage("You", message);
  userInput.value = "";
  botReply(message);
}

function appendMessage(sender, message) {
  const msgDiv = document.createElement("div");
  msgDiv.innerHTML = `<strong>${sender}:</strong> ${message}`;
  chatBox.appendChild(msgDiv);
  chatBox.scrollTop = chatBox.scrollHeight;
}

function botReply(message) {
  message = message.toLowerCase();
  let reply = "";

  if (message.includes("hello")) reply = "Hello! How can I help you with your crops today?";
  else if (message.includes("best crop for summer"))
    reply = "Crops like Cotton, Maize, and Pulses grow well in summer.";
  else if (message.includes("rainfall")) reply = "Rainfall affects irrigation and crop yield.";
  else if (message.includes("thanks")) reply = "You're welcome! 😊";
  else reply = "Sorry, I didn't understand that. Try asking about crops or seasons.";

  setTimeout(() => appendMessage("Helper", reply), 500);
}

// 🎤 Voice recognition (Mic)
let recognition;
if ("webkitSpeechRecognition" in window) {
  recognition = new webkitSpeechRecognition();
  recognition.continuous = false;
  recognition.lang = "en-IN";

  micBtn.addEventListener("click", () => {
    recognition.start();
    micBtn.textContent = "🎙️ Listening...";
  });

  recognition.onresult = function (event) {
    const transcript = event.results[0][0].transcript;
    userInput.value = transcript;
    sendMessage();
    micBtn.textContent = "🎤";
  };

  recognition.onerror = function () {
    micBtn.textContent = "🎤";
    alert("Voice recognition error. Try again.");
  };
} else {
  micBtn.style.display = "none";
}
// 🌾 MANDI PRICE LOGIC (with multiple mandis per state)
function getMandiPrice() {
  const crop = document.getElementById("mandiCrop").value;
  const location = document.getElementById("mandiLocation").value;
  const message = document.getElementById("mandiMessage");
  const tableBody = document.querySelector("#mandiTable tbody");

  tableBody.innerHTML = "";
  message.textContent = "";

  if (crop === "" || location === "") {
    message.textContent = "⚠️ Please select both crop and location!";
    return;
  }

  // Demo mandi data with multiple locations
  const mandiData = {
    wheat: {
      delhi: [
        { price: 2520, mandi: "Azadpur Mandi" },
        { price: 2480, mandi: "Narela Mandi" },
        { price: 2450, mandi: "Okhla Mandi" }
      ],
      punjab: [
        { price: 2320, mandi: "Ludhiana Mandi" },
        { price: 2350, mandi: "Patiala Mandi" },
        { price: 2300, mandi: "Amritsar Mandi" }
      ],
      haryana: [
        { price: 2400, mandi: "Karnal Mandi" },
        { price: 2380, mandi: "Ambala Mandi" },
        { price: 2410, mandi: "Hisar Mandi" }
      ],
      maharashtra: [
        { price: 2200, mandi: "Nagpur Mandi" },
        { price: 2250, mandi: "Pune Mandi" },
        { price: 2180, mandi: "Akola Mandi" }
      ],
      up: [
        { price: 2350, mandi: "Kanpur Mandi" },
        { price: 2380, mandi: "Lucknow Mandi" },
        { price: 2320, mandi: "Varanasi Mandi" }
      ]
    },

    rice: {
      delhi: [
        { price: 3200, mandi: "Narela Mandi" },
        { price: 3150, mandi: "Azadpur Mandi" },
        { price: 3100, mandi: "Ghazipur Mandi" }
      ],
      punjab: [
        { price: 3400, mandi: "Amritsar Mandi" },
        { price: 3420, mandi: "Bathinda Mandi" },
        { price: 3380, mandi: "Jalandhar Mandi" }
      ],
      haryana: [
        { price: 3300, mandi: "Kurukshetra Mandi" },
        { price: 3280, mandi: "Yamunanagar Mandi" },
        { price: 3320, mandi: "Panipat Mandi" }
      ],
      maharashtra: [
        { price: 3100, mandi: "Nashik Mandi" },
        { price: 3080, mandi: "Pune Mandi" },
        { price: 3120, mandi: "Nagpur Mandi" }
      ],
      up: [
        { price: 3000, mandi: "Varanasi Mandi" },
        { price: 3050, mandi: "Lucknow Mandi" },
        { price: 2980, mandi: "Bareilly Mandi" }
      ]
    },

    cotton: {
      maharashtra: [
        { price: 6500, mandi: "Akola Mandi" },
        { price: 6480, mandi: "Nagpur Mandi" },
        { price: 6550, mandi: "Jalgaon Mandi" }
      ],
      haryana: [
        { price: 6200, mandi: "Sirsa Mandi" },
        { price: 6180, mandi: "Hisar Mandi" },
        { price: 6250, mandi: "Fatehabad Mandi" }
      ],
      punjab: [
        { price: 6100, mandi: "Bathinda Mandi" },
        { price: 6080, mandi: "Mansa Mandi" },
        { price: 6120, mandi: "Abohar Mandi" }
      ]
    },

     // 🌽 Expanded Maize Data
  maize: {
    up: [
      { price: 1900, mandi: "Gorakhpur Mandi" },
      { price: 1880, mandi: "Varanasi Mandi" },
      { price: 1920, mandi: "Lucknow Mandi" },
      { price: 1890, mandi: "Agra Mandi" },
      { price: 1870, mandi: "Bareilly Mandi" }
    ],
    maharashtra: [
      { price: 2000, mandi: "Pune Mandi" },
      { price: 1980, mandi: "Nashik Mandi" },
      { price: 2020, mandi: "Nagpur Mandi" },
      { price: 2050, mandi: "Kolhapur Mandi" },
      { price: 1990, mandi: "Solapur Mandi" }
    ],
    haryana: [
      { price: 1950, mandi: "Hisar Mandi" },
      { price: 1940, mandi: "Rohtak Mandi" },
      { price: 1960, mandi: "Karnal Mandi" },
      { price: 1980, mandi: "Ambala Mandi" },
      { price: 1930, mandi: "Panipat Mandi" }
    ],
    madhyapradesh: [
      { price: 1970, mandi: "Indore Mandi" },
      { price: 1950, mandi: "Bhopal Mandi" },
      { price: 1985, mandi: "Ujjain Mandi" },
      { price: 2000, mandi: "Jabalpur Mandi" }
    ],
    bihar: [
      { price: 1850, mandi: "Purnea Mandi" },
      { price: 1820, mandi: "Bhagalpur Mandi" },
      { price: 1870, mandi: "Patna Mandi" },
      { price: 1890, mandi: "Muzaffarpur Mandi" }
    ]
  },

    pulses: {
      delhi: [
        { price: 5000, mandi: "Khari Baoli Mandi" },
        { price: 5050, mandi: "Azadpur Mandi" },
        { price: 4980, mandi: "Okhla Mandi" }
      ],
      up: [
        { price: 4800, mandi: "Lucknow Mandi" },
        { price: 4750, mandi: "Kanpur Mandi" },
        { price: 4700, mandi: "Varanasi Mandi" }
      ],
      maharashtra: [
        { price: 4700, mandi: "Nagpur Mandi" },
        { price: 4720, mandi: "Nashik Mandi" },
        { price: 4680, mandi: "Jalgaon Mandi" }
      ]
    }
  };

  const mandiList = mandiData[crop]?.[location];

  if (mandiList && mandiList.length > 0) {
    mandiList.forEach(item => {
      const row = `
        <tr>
          <td>${crop.charAt(0).toUpperCase() + crop.slice(1)}</td>
          <td>${location.charAt(0).toUpperCase() + location.slice(1)}</td>
          <td>₹${item.price}</td>
          <td>${item.mandi}</td>
        </tr>
      `;
      tableBody.innerHTML += row;
    });
    message.textContent = "✅ Multiple mandi results found!";
  } else {
    message.textContent = "❌ No mandi data available for this selection.";
  }
}
// 🌿 Government Subsidy Section Logic
function getSubsidy() {
  const state = document.getElementById("state").value;
  const type = document.getElementById("schemeType").value;
  const resultDiv = document.getElementById("subsidyResult");

  if (state === "" || type === "") {
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `<p style="color:red;">⚠️ Please select both state and scheme type.</p>`;
    return;
  }

  const subsidyData = {
    delhi: {
      crop: "Delhi Govt provides ₹5,000 per acre under Urban Farming Initiative.",
      equipment: "50% subsidy on small farm equipment under Krishi Yantra Yojana.",
      insurance: "PM Fasal Bima Yojana available for seasonal crops.",
      irrigation: "Up to ₹10,000 subsidy for drip irrigation installation."
    },
    punjab: {
      crop: "₹7,000 per acre support for crop diversification program.",
      equipment: "60% subsidy on machinery like rotavator, seed drill, etc.",
      insurance: "Crops covered under PM Fasal Bima Yojana with state support.",
      irrigation: "Free canal irrigation and 75% subsidy on drip systems."
    },
    haryana: {
      crop: "₹6,000 per acre for wheat and rice crop improvement schemes.",
      equipment: "40% subsidy for tractors and harvesters under state scheme.",
      insurance: "Fasal Suraksha Yojana covers up to 80% crop loss.",
      irrigation: "Subsidy up to ₹15,000 for micro-irrigation equipment."
    },
    maharashtra: {
      crop: "₹5,000 per hectare under MahaKrishi Abhiyan.",
      equipment: "50% subsidy on solar pumps and tractors.",
      insurance: "PMFBY insurance at low premium for small farmers.",
      irrigation: "Up to ₹20,000 subsidy on drip/sprinkler system."
    },
    up: {
      crop: "₹4,000 per acre for sugarcane and paddy support.",
      equipment: "40–50% subsidy on modern agricultural tools.",
      insurance: "PM Fasal Bima Yojana with ₹500 max premium per acre.",
      irrigation: "70% subsidy on solar water pumps."
    },
    mp: {
      crop: "₹6,500 per hectare under Mukhyamantri Kisan Kalyan Yojana.",
      equipment: "55% subsidy on farm implements through AgriDept portal.",
      insurance: "PM Fasal Bima and Rajya Fasal Bima both available.",
      irrigation: "₹25,000 subsidy on pipeline & drip irrigation system."
    }
  };

  const info = subsidyData[state][type];
  resultDiv.style.display = "block";
  resultDiv.innerHTML = `
    <h3>🌾 Subsidy Information</h3>
    <p><strong>State:</strong> ${state.toUpperCase()}</p>
    <p><strong>Scheme Type:</strong> ${type.charAt(0).toUpperCase() + type.slice(1)}</p>
    <p>${info}</p>
  `;
}
window.onload = function() {
  const chatBox = document.getElementById("chat-box");
  const userInput = document.getElementById("userInput");
  const sendBtn = document.getElementById("sendBtn");

  sendBtn.addEventListener("click", sendMessage);
  userInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
  });

  async function sendMessage() {
    // your chatbot logic here
  }

  function addMessage(content, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    msg.textContent = content;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msg;
  }
};
// Replace with your own OpenWeatherMap API key
const API_KEY = "REPLACE_WITH_YOUR_OPENWEATHERMAP_KEY";

const btn = document.getElementById('btn');
btn.addEventListener('click', () => {
  const city = document.getElementById('city').value.trim();
  if (!city) return alert('City daalo');
  getWeather(city);
});

async function getWeather(city) {
  try {
    // Current weather
    const curRes = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
    if (!curRes.ok) throw new Error('City not found');
    const cur = await curRes.json();
    showCurrent(cur);

    // 5 day / 3 hour forecast
    const fRes = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`);
    if (!fRes.ok) throw new Error('Forecast not available');
    const fdata = await fRes.json();
    showForecastList(fdata.list);

    // Build simple moving-average predictions:
    const temps = fdata.list.map(i => i.main.temp); // series of temps (3-hour resolution)
    const preds = movingAverageForecast(temps, 8); // use last 8 values -> predicts next 8 timepoints (~24h)
    showPredictions(preds, fdata.list[fdata.list.length-1].dt_txt);
  } catch (err) {
    alert(err.message || err);
  }
}

function showCurrent(cur) {
  document.getElementById('current').innerHTML = `
    <h3>${cur.name}, ${cur.sys.country}</h3>
    <p>Temperature: ${cur.main.temp} °C</p>
    <p>Weather: ${cur.weather[0].description}</p>
    <p>Humidity: ${cur.main.humidity}%</p>
  `;
}

function showForecastList(list) {
  const html = list.slice(0, 8).map(item => {
    return `<div style="padding:6px 0;border-bottom:1px solid #eee">
      <strong>${item.dt_txt}</strong> — ${item.main.temp} °C, ${item.weather[0].main}
    </div>`;
  }).join('');
  document.getElementById('forecast').innerHTML = `<h3>Next readings (sample)</h3>${html}`;
}

function movingAverageForecast(series, windowSize=6) {
  // take last `windowSize` values and forecast next `windowSize` points by repeating average
  if (series.length < windowSize) windowSize = Math.max(1, Math.floor(series.length/2));
  const lastWindow = series.slice(-windowSize);
  const avg = lastWindow.reduce((a,b)=>a+b,0)/lastWindow.length;
  const preds = new Array(windowSize).fill(Number(avg.toFixed(2)));
  return preds;
}

function showPredictions(preds, lastTs) {
  let dt = new Date(lastTs);
  const html = preds.map((p,i) => {
    dt = new Date(dt.getTime() + 3*60*60*1000); // each prediction step is 3 hours (because forecast list is 3-hourly)
    return `<div style="padding:6px 0">${dt.toLocaleString()} — Pred temp: ${p} °C</div>`;
  }).join('');
  document.getElementById('predictions').innerHTML = `<h3>Simple Forecast (moving average)</h3>${html}`;
}
function submitProduct() {
  const name = document.getElementById("farmerName").value;
  const product = document.getElementById("productName").value;
  const qty = document.getElementById("quantity").value;
  const price = document.getElementById("price").value;

  if (!name || !product || !qty || !price) {
    alert("Please fill all fields");
    return;
  }

  const container = document.getElementById("productList");

  const card = document.createElement("div");
  card.className = "product-card";
  card.innerHTML = `
    <strong>${product}</strong><br>
    Farmer: ${name}<br>
    Quantity: ${qty} KG<br>
    Price: ₹${price}/KG
  `;

  container.appendChild(card);

  // clear fields
  document.getElementById("farmerName").value = "";
  document.getElementById("productName").value = "";
  document.getElementById("quantity").value = "";
  document.getElementById("price").value = "";
}
