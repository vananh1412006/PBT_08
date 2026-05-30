# PHẦN A — KIỂM TRA ĐỌC HIỂU (20 điểm)

## Câu A1 (5đ) — Function Declaration vs Expression vs Arrow

### 1. Viết hàm tinhThueBaoHiem(luong) theo 3 cách

#### Cách 1: Function Declaration (Khai báo hàm)
```javascript
function tinhThueBaoHiem(luong) {
    let thue = luong > 11000000 ? luong * 0.1 : 0;
    let thuc_nhan = luong - thue;
    return { thue: thue, thuc_nhan: thuc_nhan };
}

#### Cách 2: Function Expression (Biểu thức hàm)
const tinhThueBaoHiem = function(luong) {
    let thue = luong > 11000000 ? luong * 0.1 : 0;
    let thuc_nhan = luong - thue;
    return { thue: thue, thuc_nhan: thuc_nhan };
};

#### Cách 3: Arrow Function (Hàm mũi tên)
const tinhThueBaoHiem = (luong) => {
    let thue = luong > 11000000 ? luong * 0.1 : 0;
    let thuc_nhan = luong - thue;
    return { thue: thue, thuc_nhan: thuc_nhan };
};

### 2. Sự khác nhau về Hoisting giữa 3 cách (Giải thích & Ví dụ)
// ========================================================
// TRƯỜNG HỢP 1: Gọi trước với Function Declaration -> CHẠY TỐT
// ========================================================
console.log("Khai báo hàm:", tinhThueBaoHiemDeclaration(15000000)); 
// Output: { thuong: 0, thuc_nhan: 13500000 }

function tinhThueBaoHiemDeclaration(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thuong: 0, thuc_nhan: luong - thue };
}


// ========================================================
// TRƯỜNG HỢP 2: Gọi trước với Function Expression -> BỊ LỖI
// ========================================================
try {
    console.log(tinhThueBaoHiemExpression(15000000));
} catch (error) {
    console.error("Biểu thức hàm lỗi:", error.message);
    // Output lỗi: Cannot access 'tinhThueBaoHiemExpression' before initialization
}

const tinhThueBaoHiemExpression = function(luong) {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thuong: 0, thuc_nhan: luong - thue };
};


// ========================================================
// TRƯỜNG HỢP 3: Gọi trước với Arrow Function -> BỊ LỖI
// ========================================================
try {
    console.log(tinhThueBaoHiemArrow(15000000));
} catch (error) {
    console.error("Hàm mũi tên lỗi:", error.message);
    // Output lỗi: Cannot access 'tinhThueBaoHiemArrow' before initialization
}

const tinhThueBaoHiemArrow = (luong) => {
    const thue = luong > 11000000 ? luong * 0.1 : 0;
    return { thuong: 0, thuc_nhan: luong - thue };
};

## Câu A2 (5đ) — Scope & Closure

### 1. Dự đoán Output

####  Đoạn 1:
```javascript
console.log(c.increment());  // → 1
console.log(c.increment());  // → 2
console.log(c.increment());  // → 3
console.log(c.decrement());  // → 2
console.log(c.getCount());   // → 2

#### Đoạn 2 (Sau 200ms):
Plaintext
var: 3
var: 3
var: 3
let: 0
let: 1
let: 2

### 2. Giải thích chi tiết
Tại sao Đoạn 1 hoạt động như vậy?
Hàm counter() tạo ra một phạm vi (scope) lưu trữ biến count = 0.

Khi hàm trả về một object chứa 3 hàm con (increment, decrement, getCount), cả 3 hàm này đều tạo ra một Closure. Chúng "đóng gói" và cùng chia sẻ chung một tham chiếu đến biến count ở môi trường cha.

Do đó, mọi hành động tăng/giảm đều trực tiếp thay đổi trên cùng một biến count lưu trong bộ nhớ, giúp dữ liệu được giữ trạng thái (state) liên tục.