// --- Initial Setup and Local Database ---
let marketItems = JSON.parse(localStorage.getItem('market_items')) || [
    {
        id: 1,
        category: 'cars',
        title: 'Toyota Corolla 2022',
        price: '$14,800',
        location: 'Kabul, Shahr-e Naw',
        phone: '0799123456',
        specs: { 'Year': '2022', 'Gear': 'Automatic', 'Fuel': 'Petrol', 'Mileage': '24,000 KM' },
        desc: 'Clean condition, original paint, Afghanistan customs cleared.',
        image: ''
    },
    {
        id: 2,
        category: 'mobiles',
        title: 'iPhone 15 Pro Max',
        price: '$1,180',
        location: 'Herat, City Center',
        phone: '0788123456',
        specs: { 'Storage': '256 GB', 'Battery': '98%', 'Condition': 'Like New' },
        desc: 'With original box, clean without any scratch.',
        image: ''
    }
];

// Elements
const modal = document.getElementById('uploadModal');
const openModalBtn = document.getElementById('openUploadModal');
const closeModalBtn = document.getElementById('closeUploadModal');
const categorySelect = document.getElementById('itemCategory');
const specsContainer = document.getElementById('dynamicSpecsContainer');
const uploadForm = document.getElementById('adUploadForm');
const marketGrid = document.getElementById('marketGrid');
const itemCount = document.getElementById('itemCount');
const filterPills = document.querySelectorAll('.pill');
const searchInput = document.getElementById('searchInput');
const imageInput = document.getElementById('itemImage');
const previewImg = document.getElementById('previewImg');

let currentBase64Image = '';
let activeFilter = 'all';

// Modal Open/Close
openModalBtn.addEventListener('click', () => modal.classList.add('active'));
closeModalBtn.addEventListener('click', () => modal.classList.remove('active'));
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

// Image Preview Handler
imageInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            currentBase64Image = e.target.result;
            previewImg.src = currentBase64Image;
            previewImg.style.display = 'block';
        };
        reader.readAsDataURL(file);
    }
});

// DYNAMIC FIELDS GENERATOR (The exact specifications for each category)
categorySelect.addEventListener('change', function() {
    const cat = this.value;
    let html = '';

    if (cat === 'cars') {
        html = `
            <div class="form-grid-2">
                <div class="form-group">
                    <label>Year of Manufacture *</label>
                    <input type="number" id="spec_year" class="form-control" placeholder="e.g. 2022" required>
                </div>
                <div class="form-group">
                    <label>Transmission / Gear *</label>
                    <select id="spec_gear" class="form-control">
                        <option>Automatic (اتومات)</option>
                        <option>Manual (ډنډه)</option>
                    </select>
                </div>
            </div>
            <div class="form-grid-2">
                <div class="form-group">
                    <label>Fuel Type *</label>
                    <select id="spec_fuel" class="form-control">
                        <option>Petrol (پټرول)</option>
                        <option>Diesel (ډیزل)</option>
                        <option>Hybrid (هایبرډ)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Mileage (KM driven)</label>
                    <input type="text" id="spec_km" class="form-control" placeholder="e.g. 45,000 KM">
                </div>
            </div>
        `;
    } else if (cat === 'property') {
        html = `
            <div class="form-grid-2">
                <div class="form-group">
                    <label>Property Type *</label>
                    <select id="spec_proptype" class="form-control">
                        <option>Residential Land (د استوګنې ځمکه)</option>
                        <option>House / Haweli (حوېلۍ)</option>
                        <option>Commercial Shop (دوکان/مارکېټ)</option>
                        <option>Agricultural Land (کرنیزه ځمکه)</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Total Area (مساحت) *</label>
                    <input type="text" id="spec_area" class="form-control" placeholder="e.g. 300 Sqm or 2 Jeribs" required>
                </div>
            </div>
            <div class="form-group">
                <label>Document Status (اسناد / قباله)</label>
                <input type="text" id="spec_docs" class="form-control" placeholder="e.g. Shari Document / Orfi">
            </div>
        `;
    } else if (cat === 'mobiles') {
        html = `
            <div class="form-grid-2">
                <div class="form-group">
                    <label>Internal Storage *</label>
                    <select id="spec_storage" class="form-control">
                        <option>128 GB</option>
                        <option>256 GB</option>
                        <option>512 GB</option>
                        <option>1 TB</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Battery Health %</label>
                    <input type="text" id="spec_battery" class="form-control" placeholder="e.g. 95% or 100%">
                </div>
            </div>
            <div class="form-group">
                <label>Condition *</label>
                <select id="spec_condition" class="form-control">
                    <option>Brand New (کارټن خلاص / نوی)</option>
                    <option>Used - Like New (ډېر پاک)</option>
                    <option>Used - Minor scratches (مستعمل)</option>
                </select>
            </div>
        `;
    } else if (cat === 'electronics') {
        html = `
            <div class="form-grid-2">
                <div class="form-group">
                    <label>Device Type *</label>
                    <input type="text" id="spec_elec_type" class="form-control" placeholder="e.g. Laptop, 4K TV, Fridge" required>
                </div>
                <div class="form-group">
                    <label>Brand / Model *</label>
                    <input type="text" id="spec_brand" class="form-control" placeholder="e.g. Dell / Sony">
                </div>
            </div>
            <div class="form-group">
                <label>Warranty (ګارنټي)</label>
                <input type="text" id="spec_warranty" class="form-control" placeholder="e.g. 6 Months / None">
            </div>
        `;
    } else if (cat === 'animals') {
        html = `
            <div class="form-grid-2">
                <div class="form-group">
                    <label>Animal Type *</label>
                    <input type="text" id="spec_animal_type" class="form-control" placeholder="e.g. Horse, Cow, Sheep, Bird" required>
                </div>
                <div class="form-group">
                    <label>Age (عمر)</label>
                    <input type="text" id="spec_age" class="form-control" placeholder="e.g. 2 Years">
                </div>
            </div>
            <div class="form-group">
                <label>Breed & Health Status (نسل او روغتیا)</label>
                <input type="text" id="spec_health" class="form-control" placeholder="e.g. Vaccinated, Pure Arabian Breed">
            </div>
        `;
    } else {
        html = `<p class="specs-placeholder">Select a category above to view specific specifications.</p>`;
    }

    specsContainer.innerHTML = html;
});

// Handling Form Submission & Live Save
uploadForm.addEventListener('submit', function(e) {
    e.preventDefault();

    const category = categorySelect.value;
    const title = document.getElementById('itemTitle').value;
    const price = document.getElementById('itemPrice').value;
    const location = document.getElementById('itemLocation').value;
    const phone = document.getElementById('itemPhone').value;
    const desc = document.getElementById('itemDesc').value;

    let specs = {};

    // Collect Dynamic Specs based on Category
    if (category === 'cars') {
        specs = {
            'Year': document.getElementById('spec_year')?.value || 'N/A',
            'Gear': document.getElementById('spec_gear')?.value || 'N/A',
            'Fuel': document.getElementById('spec_fuel')?.value || 'N/A',
            'Mileage': document.getElementById('spec_km')?.value || 'N/A'
        };
    } else if (category === 'property') {
        specs = {
            'Type': document.getElementById('spec_proptype')?.value || 'N/A',
            'Area': document.getElementById('spec_area')?.value || 'N/A',
            'Docs': document.getElementById('spec_docs')?.value || 'N/A'
        };
    } else if (category === 'mobiles') {
        specs = {
            'Storage': document.getElementById('spec_storage')?.value || 'N/A',
            'Battery': document.getElementById('spec_battery')?.value || 'N/A',
            'Condition': document.getElementById('spec_condition')?.value || 'N/A'
        };
    } else if (category === 'electronics') {
        specs = {
            'Device': document.getElementById('spec_elec_type')?.value || 'N/A',
            'Brand': document.getElementById('spec_brand')?.value || 'N/A',
            'Warranty': document.getElementById('spec_warranty')?.value || 'N/A'
        };
    } else if (category === 'animals') {
        specs = {
            'Type': document.getElementById('spec_animal_type')?.value || 'N/A',
            'Age': document.getElementById('spec_age')?.value || 'N/A',
            'Details': document.getElementById('spec_health')?.value || 'N/A'
        };
    }

    const newItem = {
        id: Date.now(),
        category,
        title,
        price,
        location,
        phone,
        specs,
        desc,
        image: currentBase64Image
    };

    // Save item in localStorage database
    marketItems.unshift(newItem);
    localStorage.setItem('market_items', JSON.stringify(marketItems));

    // Reset Form
    uploadForm.reset();
    currentBase64Image = '';
    previewImg.style.display = 'none';
    specsContainer.innerHTML = `<p class="specs-placeholder">Select a category above to view specific specifications.</p>`;
    modal.classList.remove('active');

    // Render updated items
    renderMarket();
});

// Render Items on Customer Screen
function renderMarket() {
    let filtered = marketItems;

    // Filter by Category
    if (activeFilter !== 'all') {
        filtered = filtered.filter(item => item.category === activeFilter);
    }

    // Filter by Search Query
    const query = searchInput.value.toLowerCase().trim();
    if (query) {
        filtered = filtered.filter(item => 
            item.title.toLowerCase().includes(query) || 
            item.location.toLowerCase().includes(query) ||
            item.category.toLowerCase().includes(query)
        );
    }

    itemCount.textContent = `${filtered.length} Items Available`;

    if (filtered.length === 0) {
        marketGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align:center; padding: 50px 0; color: #94a3b8;">
                <i class="fas fa-box-open" style="font-size: 3rem; margin-bottom: 10px;"></i>
                <p>No listings found in this category.</p>
            </div>
        `;
        return;
    }

    marketGrid.innerHTML = filtered.map(item => {
        let specsHtml = '';
        for (const [key, val] of Object.entries(item.specs)) {
            if (val && val !== 'N/A') {
                specsHtml += `<span class="spec-tag">${key}: ${val}</span>`;
            }
        }

        const fallbackIcon = {
            'cars': 'fa-car',
            'property': 'fa-city',
            'mobiles': 'fa-mobile-screen',
            'electronics': 'fa-laptop',
            'animals': 'fa-paw'
        }[item.category] || 'fa-tag';

        const imageContent = item.image 
            ? `<img src="${item.image}" alt="${item.title}">`
            : `<i class="fas ${fallbackIcon}"></i>`;

        return `
            <div class="ad-card">
                <span class="ad-badge">${item.category}</span>
                <div class="ad-img-box">
                    ${imageContent}
                </div>
                <div class="ad-body">
                    <h3 class="ad-title">${item.title}</h3>
                    <div class="ad-price">${item.price}</div>
                    
                    <div class="ad-specs-list">
                        ${specsHtml}
                    </div>

                    <div class="ad-location">
                        <i class="fas fa-location-dot"></i> ${item.location}
                    </div>

                    <div class="ad-footer-actions">
                        <a href="https://wa.me/${item.phone.replace(/[^0-9]/g, '')}" target="_blank" class="btn-whatsapp">
                            <i class="fab fa-whatsapp"></i> WhatsApp Contact
                        </a>
                        <button class="btn-delete" onclick="deleteItem(${item.id})" title="Delete as admin">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Delete Item Action
window.deleteItem = function(id) {
    if (confirm('Are you sure you want to delete this listing from the market?')) {
        marketItems = marketItems.filter(item => item.id !== id);
        localStorage.setItem('market_items', JSON.stringify(marketItems));
        renderMarket();
    }
};

// Filter Category Pills
filterPills.forEach(pill => {
    pill.addEventListener('click', function() {
        filterPills.forEach(p => p.classList.remove('active'));
        this.classList.add('active');
        activeFilter = this.getAttribute('data-category');
        renderMarket();
    });
});

// Live Search Input
searchInput.addEventListener('input', renderMarket);

// Initial Load
renderMarket();
