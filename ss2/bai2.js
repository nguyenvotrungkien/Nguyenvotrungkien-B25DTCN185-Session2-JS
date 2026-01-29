let book = prompt("Nhập vào số sach trong thư viện:");

if (book < 10) {
  console.log("Thư viện có ít sách");
} else if (book < 20) {
  console.log("Thư viện có số lượng sách vừa đủ");
} else {
  console.log("Thư viện có nhiều sách");
}
