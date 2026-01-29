// sự khác nhau giữa hai toán tử so sánh: == và ===

const variable_1 = 10
const variable_2 = "10"

console.log("sự khác nhau khi dùng ==", variable_1 == variable_2);
// toán tử == so sánh tương đối ( chỉ so sánh giá trị và không quan tâm đến kiểu dữ liệu)

console.log("sự khác nhau khi dùng ===", variable_1 === variable_2);
// toán tử === so sánh tuyệt đối ( so sánh cả giá trị và kiểu dữ liệu của một biến) [nên dùng]

// sự khác nhau giữa toán tử so sánh: != và !==

console.log("khác nhau với toán tử !=", variable_1 != variable_2);//false
// logic kiểm tra với != 
// 1. so sánh giá trị của 2 biến và không quan tâm kiểu dữ liệu => true
// 2. phủ định lại kết quả trên: !true => false

console.log("khác nhau với toán tử !==", variable_1 !== variable_2);//true
// logic kiểm tra với !==
// 1. so sánh giá trị và kiểu dữ liệu của hai biến => false
// 2. phủ định lại kết quả trên: !false => true

// toán tử logic (&& - AND và || - OR)

// 1. toán tử AND

const statement_1 = 5 > 2 && 10 > 5 && 10;

console.log("result_1: ", statement_1);
// logic xử lí
// 1. duyệt từ bên trái qua bên phải, nếu khối bên trái đúng thì tiếp tục duyệt
// duyệt đến lúc nào kết thúc thì trả về khối cuối cùng (nếu gặp đk sai dừng ngay)

// 2. toán tử or

const statement_2 = 1;

console.log("result_2: ", statement_2);
// logic xử lí
// 1. duyệt từ trái qua phải, nếu chỉ cần 1 điều kiện đúng thì sẽ lấy chính khối đó


// câu lệnh rẽ nhánh 

// 1. nếu có 1 điều kiện 

// const myAge = 18;
// if(myAge1 >= 18){
//     console.log("Đủ tuổi đi tù");
// }


// 2. nếu có 2 điều kiện

const myAge = 18;
if(myAge >= 18){
    console.log("Đủ tuổi đi tù");
} else {
    console.log("Chưa đủ tuổi đi tù");
    
}


// 3. nếu có từ 2 điều kiện trở lên, và điều kiện phải nằm trong khoảng
// if(){

// }else if{

// }else{

// }

// 4. Sử dụng switch - case : sử dụng toán tử so sánh tuyệt đối ===
// Bài toán: nhập vào số để in ra thứ trong tuần
const day = 3;
switch (day) {
    case 2:
        console.log("thứ 2");
        break;
    case 3:
        console.log("thứ 3");
        break;
    case 4:
        console.log("thứ 4");
        break;
    case 5:
        console.log("thứ 5");
        break;
    case 6:
        console.log("thứ 6");
        break;
    case 7:
        console.log("thứ 7");
        break;
    case 8:
        console.log("CN");
        break; 
}

// in ra tên quyền: cho các quyền sau: admin(quản trị viên), user(người dùng),
// customer (khách hàng), employee(Nhân viên)

const role = "admin";

switch (role) {
  case "admin":
    console.log("Quản trị viên");
    break;
  case "user":
    console.log("Người dùng");
    break;
  case "customer":
    console.log("Khách hàng");
    break;
  case "employee":
    console.log("Nhân viên");
    break;
  default:
    console.log("Quyền không hợp lệ");
}


