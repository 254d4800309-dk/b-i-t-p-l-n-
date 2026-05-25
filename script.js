// Lấy phần tử
const form = document.getElementById("habitForm");
const tableBody = document.getElementById("tableBody");
const message = document.getElementById("message");

// ==========================
// TRANG QUẢN LÝ
// ==========================
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Lấy dữ liệu input
    const mssv = document.getElementById("mssv").value.trim();
    const ten = document.getElementById("ten").value.trim();
    const time = document.getElementById("time").value;
    const duration = document.getElementById("duration").value;
    const days = document.getElementById("days").value;
    const note = document.getElementById("note").value.trim();

    // Kiểm tra MSSV có kết thúc bằng số không
    const lastChar = mssv.slice(-1);

    if (isNaN(lastChar)) {
      alert("MSSV phải kết thúc bằng số!");
      return;
    }

    // Tạo hàng mới
    const row = document.createElement("tr");

    row.innerHTML = `
            <td>${mssv}</td>
            <td>${ten}</td>
            <td>${time}</td>
            <td>${duration} phút</td>
            <td>${days}</td>
            <td>${note}</td>
        `;

    // Kiểm tra số cuối MSSV
    const lastNumber = parseInt(lastChar);

    // Lẻ -> đầu bảng | Chẵn -> cuối bảng
    if (lastNumber % 2 !== 0) {
      tableBody.prepend(row);
    } else {
      tableBody.appendChild(row);
    }

    // Kiểm tra số ngày > 15
    if (Number(days) > 15) {
      message.innerText = "Kỷ luật tạo nên sức mạnh";
      message.style.color = "green";
    } else {
      message.innerText = "";
    }

    // Xóa form sau khi submit
    form.reset();

    // Focus lại ô MSSV
    document.getElementById("mssv").focus();
  });
}

// ==========================
// TRANG DEBUG
// ==========================
function checkEmail() {
  const emailInput = document.getElementById("emailInput");
  const result = document.getElementById("result");

  if (!emailInput) return;

  const email = emailInput.value.trim();

  if (email.includes("@dhcd.edu.vn")) {
    result.innerText = "✅ Email đúng định dạng";
    result.style.color = "green";
  } else {
    result.innerText = "❌ Email không hợp lệ";
    result.style.color = "red";
  }
}
