
/* main.js - site-wide JavaScript (guarded for missing DOM elements) */

// Sample product data (same as original)
const products = [
    {
        id: 1,
        name: "Cây Lưỡi Hổ",
        price: 250000,
        image: "images/luoiho.jpg",
        category: "indoor",
        description: "Cây lưỡi hổ có khả năng thanh lọc không khí, hấp thụ chất gây ô nhiễm, cải thiện không gian sống. Cây dễ chăm sóc, phù hợp để bàn làm việc, phòng khách."
    },
    {
        id: 2,
        name: "Cây Kim Tiền",
        price: 350000,
        image: "images/caykimtien.jpg",
        category: "indoor",
        description: "Cây kim tiền mang ý nghĩa phong thủy tốt, giúp chiêu tài lộc, may mắn. Cây có sức sống mãnh liệt, lá xanh mướt quanh năm, dễ chăm sóc."
    },
    {
        id: 3,
        name: "Cây Trầu Bà",
        price: 180000,
        image: "images/trauba.jpg",
        category: "indoor",
        description: "Cây trầu bà có khả năng hấp thụ khí độc, thanh lọc không khí. Dáng cây mềm mại, có thể trồng trong chậu treo hoặc để bàn rất đẹp."
    },
    {
        id: 4,
        name: "Cây Hoa Hồng",
        price: 100000,
        image: "images/rose.jpg",
        category: "flower",
        description: "Hoa hồng với màu sắc rực rỡ, hương thơm ngào ngạt. Cây thích hợp trồng ban công, sân vườn, mang lại vẻ đẹp lãng mạn cho không gian sống."
    },
    {
        id: 5,
        name: "Xương Rồng Tai Thỏ",
        price: 120000,
        image: "images/xuongrongtaitho.jpg",
        category: "succulent",
        description: "Xương rồng tai thỏ có hình dáng ngộ nghĩnh, dễ chăm sóc, không cần tưới nhiều nước. Phù hợp để bàn làm việc, trang trí không gian nhỏ."
    },
    {
        id: 6,
        name: "Cây Tùng La Hán",
        price: 450000,
        image: "images/caytunglahan.webp",
        category: "outdoor",
        description: "Cây tùng la hán có dáng đẹp, thường được trồng làm cảnh sân vườn, công viên. Cây tượng trưng cho sự trường thọ, sức sống bền bỉ."
    },
    {
        id: 7,
        name: "Cây Lan Ý",
        price: 220000,
        image: "images/caylany.jpg",
        category: "indoor",
        description: "Cây lan ý có hoa trắng tinh khôi, giúp thanh lọc không khí, loại bỏ các chất độc hại. Cây phù hợp để bàn làm việc, phòng khách."
    },
    {
        id: 8,
        name: "Sen Đá",
        price: 90000,
        image: "images/senda.jpg",
        category: "succulent",
        description: "Sen đá với nhiều loại đa dạng, màu sắc phong phú. Cây dễ chăm sóc, thích hợp để bàn làm việc, trang trí cửa sổ, ban công nhỏ."
    },
    {
        id: 9,
        name: "Cây Phú Quý",
        price: 200000,
        image: "images/cayphuquy.jpg",
        category: "indoor",
        description: "Cây có chiều cao từ 20-60cm, lá màu hồng đỏ pha xanh, thân và cuống lá màu trắng hồng, Cây Phú Quý trong phong thủy là cây biểu tượng cho những điều tốt lành."
    },
    {
        id: 10,
        name: "Cây Lan Quân Tử",
        price: 220000,
        image: "images/lanquantu.jpg",
        category: "indoor",
        description: " Thuộc loại cây thân thảo sống lâu năm, thân chia củ và vảy giả có chiều cao 0.3-0.8m, lá lan quân tử dài 30-55cm , hơi cong mềm, màu xanh đậm, lá dày và có hình kiếm."
    },  
    {
        id: 11,
        name: "Cây Hồng Môn",
        price: 180000,
        image: "images/cayhongmon.jpg",
        category: "indoor",
        description: " Cây có thân ngắn, lá phiến màu xanh thẫm hình tim. Mo hoa dạng phiến nở rộng hình tim, có màu đỏ ngọc, màu hồng, cam."
    },
    {
        id: 12,
        name: "Vạn Niên Thanh Rũ",
        price: 250000,
        image: "images/vannienthanhru.jpg",
        category: "indoor",
        description: " Vạn niên thanh có thân tròn, mềm, thân dài hay rủ xuống nên thường được lựa chọn là cây treo, hây cây đặt bàn trang trí."
    },
     {
        id: 13,
        name: "Cây Lộc Vừng",
        price: 500000,
        image: "images/caylocvung.png",
        category: "outdoor",
        description: " Thuộc cây thân gỗ vững chãi, lá xanh mướt hình mác và tán lá rộng lớn. Hoa của cây lộc vừng nở rộ chủ yếu vào 2 mùa là đầu mùa Hạ (tháng 4-6) và đầu mùa Đông (tháng 9-11)."
    },
    {
        id: 14,
        name: "Cây Vạn Tuế",
        price: 400000,
        image: "images/cayvantue.jpg",
        category: "outdoor",
        description: " Vạn tuế là cây thường xanh, sống nhiều năm, có chiều cao trung bình từ 1.5 – 2m. Thân hình trụ và có lá mọc vòng xung quanh thân. Lá có hình lông chim, phiến lá nhỏ như gai, dài khoảng 14 – 18cm nhưng chỉ rộng 5 – 6 mm."
    },
    {
        id: 15,
        name: "Cây Hoa Sứ",
        price: 300000,
        image: "images/caysu.jpg",
        category: "flower",
        description: "Sứ đại là một loài cây cảnh đẹp dễ trồng ngoài trời phổ biến ở nước ta,cây khá cao, thân nhám, những nhánh cây dài và chắc khỏe."
    },
     {
        id: 16,
        name: "Cây Chuối Rẽ Quạt",
        price: 400000,
        image: "images/chuoirequat.jpg",
        category: "outdoor",
        description: " Là loài cây thân gỗ có khả năng cao trên 15m và rộng 3m, có tán rộng như rẻ quạt,cây cho ra những chiếc lá to giống như lá chuối, mỗi chiếc lá có thể dài từ 2,5 – 4m và rộng 80 – 150cm."
    },
    {
        id: 17,
        name: "Cây Hoa Giấy",
        price: 220000,
        image: "images/hoagiay.jpg",
        category: "flower",
        description: " Cây hoa giấy thuộc họ thân gỗ, ưa nắng, chịu hạn tốt và không có nhu cầu cao về nước,Hoa giấy có nhiều màu như hoa giấy trắng, hoa giấy hồng..vv.Những cánh hoa giấy mỏng manh xếp khéo léo thành một chùm hoa giấy vô cùng đẹp mắt."
    },
    {
        id: 18,
        name: "Cây Bằng Lăng",
        price: 300000,
        image: "images/banglangtim.jpg",
        category: "outdoor",
        description: " Loài cây này rất cao lớn, thân cây nhẵn, dáng thẳng, cành lá sum suê. Hoa của chúng khá mỏng manh, có màu tím cực kỳ đẹp,giúp tạo bóng mát, lọc khí độc."
    },
     {
        id: 19,
        name: "Cây Bàng",
        price: 300000,
        image: "images/caybang.jpg",
        category: "outdoor",
        description: " Chúng thường được sử dụng làm cây bóng mát cho các công trình kiến trúc công cộng bởi cây to lớn, tán lá rộng tạo cảm giác cực kỳ vững chãi,vẻ ngoài xanh mướt và cao lớn, cây giúp cân bằng kiến trúc sân vườn, tạo một cảnh quan hữu tình đẹp mắt"
    },
     {
        id: 20,
        name: "Cây Bạch Trầm Hương",
        price: 200000,
        image: "images/bachtramhuong.webp",
        category: "flower",
        description: " Hoa của chúng có màu trắng ngà, mọc thành chùm và mang đến hương thơm vô cùng ngọt ngào. Mùi hương từ cây giúp thư giãn đầu óc và tinh thần trở nên sảng khoái."
     },
     {
        id: 21,
        name: "Cây Hoa Nhài",
        price: 150000,
        image: "images/hoanhai.jpg",
        category: "flower",
        description: " Hoa nhài là cây cảnh ưa ấm, không chịu được giá lạnh,phát triển tốt trong môi trường bóng râm,hoa nhài có mùi thơm thanh tao, nó tạo sự sảng khoái, thư giãn cho con người."
     },
      {
        id: 22,
        name: "Cây Hoa Dành Dành",
        price: 120000,
        image: "images/hoadanhdanh.webp",
        category: "flower",
        description: "Loài hoa này nổi bật với hương thơm nồng nàn, hoa màu trắng tinh khiết hoặc trắng ngà,cây dành dành có lá mọc đối, bóng nhẵn, hoa thường nở rộ vào khoảng tháng 3-5."
     },
      {
        id: 23,
        name: " Hoa Oải Hương",
        price: 180000,
        image: "images/oaihuong.jpg",
        category: "flower",
        description: "Là một loại cây thảo, hoa có màu tím đặc trưng, oải hương có rất nhiều công dụng, mùi hương của nó được đặt trong tủ quần áo có thể lưu giữ được đến hàng tháng."
     },
     {
        id: 24,
        name: " Hoa Linh Lan",
        price: 280000,
        image: "images/linhlan.jpg",
        category: "flower",
        description: "Hoa linh lan tuy có hình dáng nhỏ bé nhưng có màu trắng tinh khôi rất cuốn hút, nó giúp bạn giải tỏa thư giãn bằng cách ngắm nó mỗi ngày. Loài hoa này sở hữu một mùi hương nhẹ nhàng, thanh nhã với vẻ ngoài mỹ lệ."
     },
     {
        id: 25,
        name: "Xương Rồng Kim Hổ",
        price: 100000,
        image: "images/xrkimho.jpg",
        category: "succulent",
        description: "Nổi bật với vẻ ngoài gai góc, gai xương rồng kim hổ màu vàng nhạt, khá cứng và dài. Thân là dáng hình cầu và được phân chia thành nhiều múi,xương rồng kim hổ tượng trưng cho sự mạnh mẽ và kiên định trong cuộc sống."
    },
    {
        id: 26,
        name: "Xương Rồng Bát Tiên",
        price: 120000,
        image: "images/xrbattien.jpg",
        category: "succulent",
        description: "Loài xương rồng phổ biến nhất ở Việt Nam,chúng dễ trồng và dễ chăm sóc, chỉ cần có ánh nắng mặt trời là đủ để chúng phát triển mạnh mẽ,loài này thường sinh trưởng rất nhanh và được ưa chuộng bởi vẻ đẹp của hoa màu cam đậm hoặc hồng đậm."
    },
     {
        id: 27,
        name: "Xương Rồng Astro",
        price: 200000,
        image: "images/xrastro.jpg",
        category: "succulent",
        description: "Cây xương rồng Astro thu hút người yêu cây cảnh với hình dáng giống như những ngôi sao lớn,xương rồng Astro có thể có 4 hoặc 7 cạnh và không có gai,loại xương rồng này dễ chăm sóc và thích nắng nhiều."
    }
    

    

];

let cart = [];
let currentProduct = null;
let currentQty = 1;

// DOM helpers (guard existence)
function qs(sel){ return document.querySelector(sel); }
function qsa(sel){ return Array.from(document.querySelectorAll(sel)); }

// Format price
function formatPrice(price) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
}

// Render products into a container (if container exists)
function renderProductsInto(containerId, productsToRender) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = '';
    productsToRender.forEach(product => {
        const el = document.createElement('div');
        el.className = 'plant-card bg-white rounded-lg overflow-hidden shadow-md transition duration-300';
        el.innerHTML = `
            <div class="relative">
                <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover">
                <div class="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded">${formatPrice(product.price)}</div>
            </div>
            <div class="p-4">
                <h3 class="font-bold text-lg mb-2">${product.name}</h3>
                <p class="text-gray-600 text-sm mb-4 line-clamp-2">${product.description}</p>
                <div class="flex justify-between items-center">
                    <button class="view-detail-btn bg-green-600 hover:bg-green-700 text-white py-1 px-4 rounded text-sm transition" data-id="${product.id}">
                        Xem chi tiết
                    </button>
                    <button class="add-to-cart-btn bg-gray-200 hover:bg-green-600 hover:text-white text-gray-800 py-1 px-3 rounded-full transition" data-id="${product.id}">
                        <i class="fas fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(el);
    });

    // attach listeners
    qsa('.view-detail-btn').forEach(btn => {
        btn.removeEventListener('click', viewDetailHandler);
        btn.addEventListener('click', viewDetailHandler);
    });
    qsa('.add-to-cart-btn').forEach(btn => {
        btn.removeEventListener('click', addToCartHandler);
        btn.addEventListener('click', addToCartHandler);
    });
}

function viewDetailHandler(e){
    const id = parseInt(e.currentTarget.getAttribute('data-id'));
    showQuickView(id);
}
function addToCartHandler(e){
    const id = parseInt(e.currentTarget.getAttribute('data-id'));
    addToCart(id, 1);
}

// Quick view modal (guard)
function showQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    currentProduct = product;
    currentQty = 1;

    const modal = qs('#quick-view-modal');
    if (!modal) return;

    qs('#quick-view-title') && (qs('#quick-view-title').textContent = product.name);
    qs('#quick-view-image') && (qs('#quick-view-image').src = product.image);
    qs('#quick-view-name') && (qs('#quick-view-name').textContent = product.name);
    qs('#quick-view-price') && (qs('#quick-view-price').textContent = formatPrice(product.price));
    qs('#quick-view-description') && (qs('#quick-view-description').textContent = product.description);
    qs('#product-qty') && (qs('#product-qty').textContent = currentQty);

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

// Cart functions
function addToCart(productId, quantity) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(i => i.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity });
    }
    updateCart();
    showToast(`Đã thêm ${product.name} vào giỏ hàng`);
}

function updateCart() {
    const cartCountEl = qs('#cart-count');
    if (cartCountEl) {
        const totalItems = cart.reduce((s,i)=>s+i.quantity,0);
        cartCountEl.textContent = totalItems;
    }
    const cartItemsContainer = qs('#cart-items');
    const emptyMsg = qs('#empty-cart-message');
    const cartTotalEl = qs('#cart-total');
    if (!cartItemsContainer || !cartTotalEl) return;

    if (cart.length === 0) {
        if (emptyMsg) {
            emptyMsg.classList.remove('hidden');
            cartItemsContainer.innerHTML = '';
            cartItemsContainer.appendChild(emptyMsg);
        }
        cartTotalEl.textContent = formatPrice(0);
        return;
    }

    if (emptyMsg) emptyMsg.classList.add('hidden');

    let html = '';
    let total = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        html += `
            <div class="cart-item-enter flex items-center py-4 border-b">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded mr-4">
                <div class="flex-grow">
                    <h4 class="font-bold">${item.name}</h4>
                    <p class="text-green-600">${formatPrice(item.price)}</p>
                    <div class="flex items-center mt-2">
                        <button class="change-qty bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded" data-id="${item.id}" data-change="-1">-</button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="change-qty bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded" data-id="${item.id}" data-change="1">+</button>
                    </div>
                </div>
                <button class="remove-item text-red-500 hover:text-red-700 ml-4" data-id="${item.id}">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
    });
    cartItemsContainer.innerHTML = html;
    cartTotalEl.textContent = formatPrice(total);

    qsa('.change-qty').forEach(btn=>{
        btn.removeEventListener('click', changeQtyHandler);
        btn.addEventListener('click', changeQtyHandler);
    });
    qsa('.remove-item').forEach(btn=>{
        btn.removeEventListener('click', removeItemHandler);
        btn.addEventListener('click', removeItemHandler);
    });
}

function changeQtyHandler(e){
    const id = parseInt(e.currentTarget.getAttribute('data-id'));
    const change = parseInt(e.currentTarget.getAttribute('data-change'));
    const item = cart.find(i=>i.id===id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
        cart = cart.filter(i=>i.id!==id);
    }
    updateCart();
}

function removeItemHandler(e){
    const id = parseInt(e.currentTarget.getAttribute('data-id'));
    cart = cart.filter(i=>i.id!==id);
    updateCart();
}

// Filtering and searching
function filterProductsBy(category) {
    if (category === 'all') return products;
    return products.filter(p => p.category === category);
}

function searchProducts(query) {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q));
}

// Toast helper
function showToast(message, timeout=2000) {
    const n = document.createElement('div');
    n.className = 'fixed top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg flex items-center z-50';
    n.textContent = message;
    document.body.appendChild(n);
    setTimeout(()=>{ n.classList.add('opacity-0','transition','duration-500'); setTimeout(()=>n.remove(),500); }, timeout);
}

// Contact form validation
function setupContactForm() {
    const form = qs('#contact-form');
    if (!form) return;
    form.addEventListener('submit', function(e){
        e.preventDefault();
        const name = form.querySelector('input[name="name"]').value.trim();
        const email = form.querySelector('input[name="email"]').value.trim();
        const message = form.querySelector('textarea[name="message"]').value.trim();
        const phone = form.querySelector('input[name="phone"]') ? form.querySelector('input[name="phone"]').value.trim() : '';
        if (name.length < 2) { showToast('Vui lòng nhập tên hợp lệ'); return; }
        const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
        if (!emailRe.test(email)) { showToast('Vui lòng nhập email hợp lệ'); return; }
        if (message.length < 10) { showToast('Nội dung yêu cầu ít nhất 10 ký tự'); return; }
        showToast('Gửi liên hệ thành công! Chúng tôi sẽ phản hồi sớm.', 3000);
        form.reset();
    });
}

// Initialize on DOMContentLoaded
document.addEventListener('DOMContentLoaded', function(){
    // Render products where container exists
    renderProductsInto('products-container', products);
    // Category buttons (if present)
    qsa('.category-btn').forEach(btn=>{
        btn.addEventListener('click', function(){
            qsa('.category-btn').forEach(b=>b.classList.remove('active'));
            this.classList.add('active');
            const cat = this.getAttribute('data-category');
            renderProductsInto('products-container', filterProductsBy(cat));
        });
    });
    // Search
    const searchInput = qs('#search-input');
    const searchBtn = qs('#search-btn');
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', ()=>{
            renderProductsInto('products-container', searchProducts(searchInput.value));
        });
        searchInput.addEventListener('keypress', (e)=>{
            if (e.key === 'Enter') renderProductsInto('products-container', searchProducts(searchInput.value));
        });
    }
    // Mobile menu button
    const mobileMenuBtn = qs('#mobile-menu-btn');
    const mobileMenu = qs('#mobile-menu');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', ()=> mobileMenu.classList.toggle('hidden'));
    }
    // Cart modal open/close
    const cartBtn = qs('#cart-btn');
    const cartModal = qs('#cart-modal');
    const closeCartBtn = qs('#close-cart-btn');
    if (cartBtn && cartModal) {
        cartBtn.addEventListener('click', ()=>{ cartModal.classList.remove('hidden'); cartModal.classList.add('flex'); });
    }
    if (closeCartBtn && cartModal) {
        closeCartBtn.addEventListener('click', ()=>{ cartModal.classList.add('hidden'); cartModal.classList.remove('flex'); });
    }
    // Quick view close
    const closeQuickViewBtn = qs('#close-quick-view-btn');
    const quickViewModal = qs('#quick-view-modal');
    if (closeQuickViewBtn && quickViewModal) {
        closeQuickViewBtn.addEventListener('click', ()=>{ quickViewModal.classList.add('hidden'); quickViewModal.classList.remove('flex'); });
    }
    // Quick view qty buttons if present
    const dec = qs('#decrease-qty'), inc = qs('#increase-qty'), qtyEl = qs('#product-qty'), addToCartBtn = qs('#add-to-cart-btn');
    if (dec && inc && qtyEl) {
        dec.addEventListener('click', ()=>{ if (currentQty>1) { currentQty--; qtyEl.textContent = currentQty; }});
        inc.addEventListener('click', ()=>{ currentQty++; qtyEl.textContent = currentQty; });
    }
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', ()=>{
            if (currentProduct) addToCart(currentProduct.id, currentQty);
            if (quickViewModal) { quickViewModal.classList.add('hidden'); quickViewModal.classList.remove('flex'); }
            currentQty = 1;
            if (qtyEl) qtyEl.textContent = currentQty;
        });
    }
    // Checkout / payment modal
   // Checkout modal (form + payment combined)
const checkoutBtn = qs('#checkout-btn');
const checkoutModal = qs('#checkout-modal');
const closeCheckoutBtn = qs('#close-checkout');

if (checkoutBtn && checkoutModal) {
    checkoutBtn.addEventListener('click', ()=>{
        if (cart.length === 0) return; // Không mở nếu giỏ trống
        const cartModalEl = qs('#cart-modal');
        if (cartModalEl) cartModalEl.classList.add('hidden');
        checkoutModal.classList.remove('hidden');
        checkoutModal.classList.add('flex');
    });
}

if (closeCheckoutBtn && checkoutModal) {
    closeCheckoutBtn.addEventListener('click', ()=>{
        checkoutModal.classList.add('hidden');
        checkoutModal.classList.remove('flex');
    });
}

    // Payment method selection
    const paymentMethods = qsa('.payment-method');
    if (paymentMethods.length > 0) {
        paymentMethods.forEach(method=>{
            method.addEventListener('click', ()=>{
                paymentMethods.forEach(m => m.classList.remove('border-green-600','bg-green-50'));
                method.classList.add('border-green-600','bg-green-50');
                const selected = method.getAttribute('data-method');
                const paymentDetails = qs('#payment-details'), bankDetails = qs('#bank-details'), momoDetails = qs('#momo-details');
                if (paymentDetails) paymentDetails.classList.remove('hidden');
                if (bankDetails) bankDetails.classList.add('hidden');
                if (momoDetails) momoDetails.classList.add('hidden');
                if (selected === 'bank' && bankDetails) bankDetails.classList.remove('hidden');
                if (selected === 'momo' && momoDetails) momoDetails.classList.remove('hidden');
                const confirmBtn = qs('#confirm-payment-btn');
                if (confirmBtn) confirmBtn.disabled = false;
            });
        });
    }
    // confirm payment
   const confirmPaymentBtn = qs('#confirm-payment-btn');
if (confirmPaymentBtn) {
    confirmPaymentBtn.addEventListener('click', ()=>{
        showToast('Thanh toán đã được ghi nhận. Cám ơn bạn!');
        const checkoutModalEl = qs('#checkout-modal');
        if (checkoutModalEl) {
            checkoutModalEl.classList.add('hidden');
            checkoutModalEl.classList.remove('flex');
        }
        cart = [];
        updateCart();
    });
}
    // Click outside to close modals
    window.addEventListener('click', (e)=>{
        const cModal = qs('#cart-modal'), qModal = qs('#quick-view-modal'), pModal = qs('#payment-modal');
        if (cModal && e.target === cModal) { cModal.classList.add('hidden'); cModal.classList.remove('flex'); }
        if (qModal && e.target === qModal) { qModal.classList.add('hidden'); qModal.classList.remove('flex'); }
        if (pModal && e.target === pModal) { pModal.classList.add('hidden'); pModal.classList.remove('flex'); }
    });

    // initialize contact form
    setupContactForm();

    // ensure cart UI is consistent on load
    updateCart();
});
