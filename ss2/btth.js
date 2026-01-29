// 1. Khai báo các biến cần thiết
// Sử dụng lệnh prompt() để nhập lần lượt các thông tin sau và lưu vào các biến:
// - Tên người dùng (Ví dụ: "Nguyen Van A")
// - Vai trò (Nhập một trong các từ: "admin", "student", "guest")
// - Số dư tài khoản thẻ (Ví dụ: "50000" hoặc để rỗng/0 nếu hết tiền)
// - Trạng thái thẻ thư viện (Nhập "true" nếu đang hoạt động, hoặc để rỗng/nhập khác để coi như bị khóa)
// - Số ngày quá hạn trả sách (Ví dụ: 0 là đúng hạn, 5 là quá hạn 5 ngày)

let userName = "Nguyễn Võ Trung Kiên";
let role = "student";
let balance = 50000;
let cardStatus = true;
let expirationDate = 5;

// Kiểm tra quyền truy cập dựa vào biến Vai trò (cần chuẩn hóa về chữ thường trước khi check):
// - Nếu là "admin": In ra "Chào Admin, bạn có toàn quyền hệ thống".
// - Nếu là "student": In ra "Chào sinh viên, bạn có thể mượn sách".
// - Nếu là "guest": In ra "Chào khách, bạn chỉ có thể đọc tại chỗ".
// - Trường hợp khác (default): In ra "Lỗi: Vai trò không hợp lệ!".

switch (role) {
case "admin":
    console.log("Chào Admin, bạn có toàn quyền hệ thống");
    break;
case "student":
    console.log("Chào sinh viên, bạn có thể mượn sách");
// Kiểm tra điều kiện mượn sách:
// Người dùng CHỈ ĐƯỢC PHÉP mượn sách khi thỏa mãn các điều kiện sau:
// - Tên người dùng không được để trống (Gợi ý: Kiểm tra Truthy/Falsy).
// - Vai trò phải là "student" HOẶC "admin".
// - Số dư tài khoản phải lớn hơn 0 VÀ Trạng thái thẻ phải là true (Hoạt động).
// Nếu đủ điều kiện: In ra "ĐƯỢC PHÉP MƯỢN SÁCH".
// Nếu không đủ điều kiện: In ra "YÊU CẦU BỊ TỪ CHỐI" và ghi rõ lý do (nếu có thể).
    if (userName.trim() && balance > 0 && cardStatus) {
        console.log("ĐƯỢC PHÉP MƯỢN SÁCH");
// Tính phí phạt trả muộn dựa vào số ngày quá hạn:
// - Nếu số ngày <= 0: Không phạt. In ra "Cảm ơn bạn đã trả đúng hạn".
// - Nếu số ngày từ 1 đến 5 ngày: Phạt 5.000đ/ngày.
// - Nếu số ngày từ 6 đến 10 ngày: Phạt 10.000đ/ngày.
// - Nếu số ngày > 10 ngày: Phạt 200.000đ (cố định) và in thêm cảnh báo "TÀI KHOẢN BỊ KHÓA".
if (expirationDate <= 0){
    console.log("Cảm ơn bạn đã trả đúng hạn");
}else if( expirationDate >= 1 && expirationDate <= 5 ){
    console.log("Số tiền phạt là: ", expirationDate * 5000);
}else if( expirationDate >= 5 && expirationDate <= 10){
    console.log("Số tiền phạt là: ", expirationDate * 10000);
}else if(expirationDate > 10) {
    console.log("Phạt 200.000đ- Tài Khoản bị khoá!!!");
    } else {
        if(!userName.trim()){
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: tên người dùng bị trống!");
        } else if(balance <= 0){
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Số dư trong tài khoản không đủ!");
        } else {
            console.log("YÊU CẦU BỊ TỪ CHỐI. Lý do: Thẻ không hoạt động!");
        }
    }}
    break;
    case"guest":
    console.log("Chào khách, bạn chỉ có thể đọc tại chỗ");
    break;
  default:
    console.log("Lỗi: Vai trò không hợp lệ!");
}

// Sử dụng console.log() và Template String để in ra kết quả với định dạng sau (chú ý các thông tin phải được xử lý đúng như yêu cầu trên):
 console.log(`
--- HỆ THỐNG MƯỢN TRẢ ---
Người dùng: ${userName}
Quyền hạn: Chào sinh viên, bạn có thể mượn sách
Kết quả mượn: ĐƯỢC PHÉP MƯỢN SÁCH
Tình trạng trả sách: Quá hạn ${expirationDate} ngày
Tiền phạt: 25000đ
`);
