// document.addEventListener("DOMContentLoaded", function () {
// display gas price top of the page
const display = document.getElementById('gas-display');
let gasData = [];
let index = 0;

async function loadGasPrices() {
  const res = await fetch('./assets/data/gasprice.json');
  gasData = await res.json();
  showNext();
  setInterval(showNext, 4500);
}

function showNext() {
  if (!gasData.length) return;

  const item = gasData[index % gasData.length];
  display.classList.remove('opacity-100', 'translate-y-0');
  display.classList.add('opacity-0', 'translate-y-full');

  setTimeout(() => {
    if (window.innerWidth < 1024) { // mobile/tablet
      display.innerHTML = `<div><b>${item.area}</b> - Bình 12kg: <b>${item.price12}</b> - Bình 45kg: <b>${item.price45}</b></div>`;
    } else { // desktop
      display.innerHTML = `
            <div><b>${item.area}</b></div>
            <div>Bình 12kg: <b>${item.price12}</b></div>
            <div>Bình 45kg: <b>${item.price45}</b></div>
          `;
    }
    display.classList.remove('opacity-0', 'translate-y-full');
    display.classList.add('opacity-100', 'translate-y-0');
  }, 200);

  index++;
}

loadGasPrices();

// Handle mobile menu
const menuBtn = document.getElementById('menuBtn');
const closeMenuBtn = document.getElementById('closeMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');
console.log(mobileMenu.classList);


if (menuBtn && closeMenuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('translate-x-full');
  });

  closeMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.add('translate-x-full');
  });
} else {
  console.error("❌ Một hoặc nhiều phần tử không tồn tại.");
}

const swiper = new Swiper(".myBannerSwiper", {
  loop: true,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  pagination: {
    el: ".banner-swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".banner-swiper-button-next",
    prevEl: ".banner-swiper-button-prev",
  },
});


// When the user clicks anywhere outside of the modal, close it
var modal = document.getElementById('ticketModal');
window.onclick = function (event) {
  if (event.target == modal) {
    modal.style.display = "none";
  }
}

// Captcha
let currentCaptcha = '';

function generateCaptcha() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  currentCaptcha = Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  document.getElementById("captchaText").innerText = currentCaptcha;
}

function validateCaptcha(input) {
  return input.toUpperCase() === currentCaptcha;
}

generateCaptcha(); // khởi tạo ban đầu

// Scroll Top
const backToTopBtn = document.getElementById("backToTopBtn");

window.addEventListener("scroll", () => {
  if (window.scrollY > 300) {
    backToTopBtn.classList.remove("hidden");
  } else {
    backToTopBtn.classList.add("hidden");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
})

// Initialize Products Swiper
const productsSwiper = new Swiper(".productsSwiper", {
  slidesPerView: 1,
  spaceBetween: 30,
  loop: true,
  navigation: {
    nextEl: ".products-swiper-button-next",
    prevEl: ".products-swiper-button-prev",
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

// Tabs logic for network section
document.addEventListener('DOMContentLoaded', function () {

  const tabBtns = document.querySelectorAll('.network-tab');
  const tabContents = document.getElementById('networkTabContents');
  function renderTab(tab) {
    // const data = tabData[tab];
    if (tab === 'branches') {
      tabContents.innerHTML = `
            <div class="flex-1 flex flex-col justify-center">
              <p class="text-xl font-bold mb-2 text-black">Hệ thống chi nhánh</p>
              <div class="overflow-x-auto">
                <table class="min-w-full border border-gray-300 border-collapse text-sm">
                  <thead class="bg-[#2b398b] text-white">
                    <tr>
                      <th class="px-3 py-2 border border-gray-300">Các khu vực</th>
                      <th class="px-3 py-2 border border-gray-300">Địa chỉ</th>
                      <th class="px-3 py-2 border border-gray-300">Số điện thoại</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">Số 378 Đường Hùng Vương, Q. Hồng Bàng, Tp. Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">022 5379 8615</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Miền Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Tầng 11, Tòa nhà Viện Dầu Khí, 167 Trung Kính, P Yên Hoà, Q Cầu Giấy, Tp Hà Nội</td>
                      <td class="px-3 py-2 border border-gray-300">024 3766 7759</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Tây Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Cụm CN Lâm Thao, xã Phùng Nguyên, Huyện Lâm Thao, Tỉnh Phú Thọ</td>
                      <td class="px-3 py-2 border border-gray-300">021 0381 8436</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Thái Nguyên</td>
                      <td class="px-3 py-2 border border-gray-300">Cụm CN số 5, P Tân Thành, TP Thái Nguyên</td>
                      <td class="px-3 py-2 border border-gray-300">020 8373 4555</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Hoà Bình</td>
                      <td class="px-3 py-2 border border-gray-300">Tổ 8, P Thái Bình, TP Hoà Bình, Tỉnh Hoà Bình</td>
                      <td class="px-3 py-2 border border-gray-300">021 8385 3333</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Bắc Giang</td>
                      <td class="px-3 py-2 border border-gray-300">Lô E19 đường Trần Quang Khải, P Thọ Xương, TP Bắc Giang, Tỉnh Bắc Giang</td>
                      <td class="px-3 py-2 border border-gray-300">020 4353 5566</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Duyên Hải</td>
                      <td class="px-3 py-2 border border-gray-300">G6, đường D4, KCN Hoà Xá, P Mỹ Xá, TP Nam Định</td>
                      <td class="px-3 py-2 border border-gray-300">022 8386 8669</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">PV GAS LPG Quảng Ninh</td>
                      <td class="px-3 py-2 border border-gray-300">Số nhà 188, đường Trần Phú, tổ 15, P Cẩm Thành, TP Cẩm Phả, tỉnh Quảng Ninh</td>
                      <td class="px-3 py-2 border border-gray-300">020 3393 8818</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          `;
    } else if (tab === 'stations') {
      tabContents.innerHTML = `
            <div class="flex-1 flex flex-col justify-center">
              <p class="text-xl font-bold mb-2 text-black">Hệ thống trạm chiết nạp</p>
              <div class="overflow-x-auto">
                <table class="min-w-full border border-gray-300 border-collapse text-sm">
                  <thead class="bg-[#2b398b] text-white">
                    <tr>
                      <th class="px-3 py-2 border border-gray-300">Khu vực</th>
                      <th class="px-3 py-2 border border-gray-300">Trạm chiết nạp</th>
                      <th class="px-3 py-2 border border-gray-300">Địa điểm</th>
                      <th class="px-3 py-2 border border-gray-300">Công suất (tấn/tháng)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Tây Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Trạm chiết nạp LPG Phú Thọ</td>
                      <td class="px-3 py-2 border border-gray-300">Cụm CN Lâm Thao, xã Phùng Nguyên, Huyện Lâm Thao, Tỉnh Phú Thọ</td>
                      <td class="px-3 py-2 border border-gray-300">600</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Tây Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Trạm chiết nạp LPG Thái Nguyên</td>
                      <td class="px-3 py-2 border border-gray-300">Cụm CN số 5, khu trung tâm số 7, Phường Tân Thành, TP Thái Nguyên</td>
                      <td class="px-3 py-2 border border-gray-300">570</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Đông Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Trạm chiết nạp LPG Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">Số 378 đường Hùng Vương, P Hùng Vương, Q Hồng Bàng, TP Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">500</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Đông Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Trạm chiết nạp LPG Hà Nội</td>
                      <td class="px-3 py-2 border border-gray-300">Thôn Tế Xuyên, xã Đình Xuyên, H Gia Lâm, TP Hà Nội</td>
                      <td class="px-3 py-2 border border-gray-300">1 100</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Đông Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Trạm chiết nạp LPG Nam Định</td>
                      <td class="px-3 py-2 border border-gray-300">Xã Tân Thành, Huyện Vụ Bản, Tỉnh Nam Định</td>
                      <td class="px-3 py-2 border border-gray-300">500</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          `;
    } else if (tab === 'warehouses') {
      tabContents.innerHTML = `
            <div class="flex-1 flex flex-col justify-center">
              <p class="text-xl font-bold mb-2 text-black">Hệ thống kho chứa</p>
              <div class="overflow-x-auto">
                <table class="min-w-full border border-gray-300 border-collapse text-sm">
                  <thead class="bg-[#2b398b] text-white">
                    <tr>
                      <th class="px-3 py-2 border border-gray-300">Khu vực</th>
                      <th class="px-3 py-2 border border-gray-300">Tên kho</th>
                      <th class="px-3 py-2 border border-gray-300">Địa điểm</th>
                      <th class="px-3 py-2 border border-gray-300">Công suất nhập tàu (MT/h)</th>
                      <th class="px-3 py-2 border border-gray-300">Sức chứa (MT)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">Tổng kho LPG Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">Số 378 đường Hùng Vương, P Hùng Vương, Q Hồng Bàng, TP Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">100 - 200</td>
                      <td class="px-3 py-2 border border-gray-300">1 100</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">Tổng kho LPG Miền Bắc</td>
                      <td class="px-3 py-2 border border-gray-300">Khu CN Đình Vũ, TP Hải Phòng</td>
                      <td class="px-3 py-2 border border-gray-300">100 - 170</td>
                      <td class="px-3 py-2 border border-gray-300">3 000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          `;
    } else if (tab === 'centers') {
      tabContents.innerHTML = `
            <div class="flex-1 flex flex-col justify-center">
              <p class="text-xl font-bold mb-2 text-black">Hệ thống TT Sơn sửa & Kiểm định</p>
              <div class="overflow-x-auto">
                <table class="min-w-full border border-gray-300 border-collapse text-sm">
                  <thead class="bg-[#2b398b] text-white">
                    <tr>
                      <th class="px-3 py-2 border border-gray-300">Khu vực</th>
                      <th class="px-3 py-2 border border-gray-300">Trung tâm sơn sửa kiểm định bình Gas</th>
                      <th class="px-3 py-2 border border-gray-300">Địa điểm</th>
                      <th class="px-3 py-2 border border-gray-300">Công suất (vỏ bình/tháng)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Hà Nội</td>
                      <td class="px-3 py-2 border border-gray-300">Trung tâm sơn sửa kiểm định bình Gas Hà Nội (TQT)</td>
                      <td class="px-3 py-2 border border-gray-300">Thôn Tế Xuyên, xã Đình Xuyên, Huyện Gia Lâm, TP Hà Nội</td>
                      <td class="px-3 py-2 border border-gray-300">8 000 - 10 000</td>
                    </tr>
                    <tr class="even:bg-blue-50">
                      <td class="px-3 py-2 border border-gray-300 font-semibold">Nam Định</td>
                      <td class="px-3 py-2 border border-gray-300">Trung tâm sơn sửa kiểm định bình Gas Nam Định</td>
                      <td class="px-3 py-2 border border-gray-300">Khu Công Nghiệp Hoà Xá, Tỉnh Nam Định</td>
                      <td class="px-3 py-2 border border-gray-300">16 000</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          `;
    }
    tabContents.classList.add('tab-active-shadow');
    tabContents.classList.add('fade-in');
    setTimeout(() => tabContents.classList.remove('fade-in'), 400);
  }
  tabBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      tabBtns.forEach(b => {
        b.classList.remove('active', 'bg-[#2b398b]', 'text-white', 'shadow');
        b.classList.add('bg-gray-200', 'text-black');
        b.classList.remove('text-[#2b398b]');
      });
      this.classList.add('active');
      this.classList.remove('bg-gray-200', 'text-black');
      renderTab(this.dataset.tab);
    });
  });
  // Khởi tạo tab đầu tiên
  renderTab('branches');
});