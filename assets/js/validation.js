const sheetURL = 'https://script.google.com/macros/s/AKfycbz7vo15IXd8Adylt71fZShmBk3gujg1HIiwuNpn5XMvWeTv_FFCrJmVAE0FaLSHGQ3m/exec';

function showError(input, message) {
  let error = input.nextElementSibling;
  if (!error || !error.classList.contains('error')) {
    error = document.createElement('p');
    error.className = 'text-red-500 text-sm mt-1 error';
    input.parentNode.appendChild(error);
  }
  error.innerText = message;
}

function clearErrors() {
  document.querySelectorAll('.error').forEach(el => el.remove());
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


const form = document.getElementById("infoForm");
console.log(form);

form.addEventListener('submit', async function (e) {
  e.preventDefault();
  clearErrors();

  const name = this.querySelector('input[placeholder="Họ Tên"]');
  const address = this.querySelector('input[placeholder="Địa chỉ"]');
  const phone = this.querySelector('input[placeholder="Số điện thoại"]');
  const email = this.querySelector('input[placeholder="Email"]');
  const message = this.querySelector('textarea');
  const captchaInput = document.getElementById("captchaInput");

  let isValid = true;

  if (!name.value.trim()) { showError(name, 'Họ tên không được bỏ trống'); isValid = false; }
  if (!address.value.trim()) { showError(address, 'Địa chỉ không được bỏ trống'); isValid = false; }
  if (!phone.value.trim()) { showError(phone, 'Số điện thoại không được bỏ trống'); isValid = false; }
  if (email.value.trim() && !isValidEmail(email.value)) {
    showError(email, 'Email không hợp lệ'); isValid = false;
  }
  if (!validateCaptcha(captchaInput.value)) {
    showError(captchaInput, 'Mã xác nhận không đúng');
    generateCaptcha();
    isValid = false;
  }

  // const lastSubmit = localStorage.getItem("lastSubmit");
  // if (lastSubmit && Date.now() - Number(lastSubmit) < 3600000) {
  //   alert("Đã có lỗi xảy ra, hãy thử lại sau 60 phút");
  //   return;
  // }

  if (!isValid) return;

  try {
    // Bước 1: kiểm tra tồn tại
    // const resCheck = await fetch(sheetURL, {
    //   method: 'POST',
    //   body: JSON.stringify({
    //     phone: phone.value,
    //     email: email.value,
    //   }),
    //   headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    // });

    // const checkData = await resCheck.json();

    // if (checkData.status === 'error') {
    //   alert(checkData.message);
    //   return;
    // }

    // if (checkData.status === 'duplicate') {
    //   alert(checkData.message);
    //   return;
    // }

    // Bước 2: gửi thông tin
    const res = await fetch(sheetURL, {
      method: 'POST',
      body: JSON.stringify({
        name: name.value,
        address: address.value,
        phone: phone.value,
        email: email.value,
        message: message.value,
      }),
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    const data = await res.json();
    alert(data.message || "Gửi thành công!");
    form.reset();
    if (data.status === 'error') {
      alert(data.message);
      return;
    }

    if (data.status === 'duplicate') {
      alert(data.message);
      return;
    }
    // Lưu thời gian gửi để giới hạn 1h
    localStorage.setItem("lastSubmit", Date.now().toString());
  } catch (err) {
    console.error(err);
    alert("Đã xảy ra lỗi, vui lòng thử lại sau.");
  }
});
