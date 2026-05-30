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

## Câu A3 (5đ) — Array Methods

Giả định mảng ban đầu: `const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];`

### 1. Lấy các số chẵn
```javascript
const soChan = nums.filter(n => n % 2 === 0);

### 2. Nhân mỗi số với 3
JavaScript
const nhanBa = nums.map(n => n * 3);
### 3. Tính tổng tất cả
JavaScript
const tong = nums.reduce((acc, n) => acc + n, 0);
### 4. Tìm số đầu tiên > 7
JavaScript
const dauTienLonHon7 = nums.find(n => n > 7);
### 5. Kiểm tra CÓ số > 10 không
JavaScript
const coSoLonHon10 = nums.some(n => n > 10);
### 6. Kiểm tra TẤT CẢ đều > 0
JavaScript
const tatCaLonHon0 = nums.every(n => n > 0);
### 7. Tạo mảng "Số X là [chẵn/lẻ]"
JavaScript
const chuoiChanLe = nums.map(n => `Số ${n} là ${n % 2 === 0 ? "chẵn" : "lẻ"}`);
### 8. Đảo ngược mảng (không mutate mảng gốc)
JavaScript
const daoNguoc = [...nums].reverse(); // Sử dụng Spread Operator [...] để nhân bản trước 

## Câu A4 (5đ) — Object Destructuring & Spread

### 1. Dự đoán Output

```javascript
console.log(name, price, ram, color);  // → iPhone 16 25990000 8 Titan
console.log(specs);                     // →  ReferenceError: specs is not defined

console.log(updated.price);            // → 23990000
console.log(updated.sale);             // → true
console.log(product.price);            // → 25990000 (Mảng gốc KHÔNG đổi)

console.log(product.specs.ram);        // → 16 (Gốc BỊ ĐỔI theo!)

### 2. Giải thích chi tiết "Cạm bẫy" (Gotchas)
 Tại sao console.log(specs) lại dính lỗi ReferenceError?
Khi bác viết cú pháp destructuring lồng nhau: const { specs: { ram, color } } = product;

Bản chất dấu hai chấm : ở đây đóng vai trò là phép đổi hướng (mapping). JavaScript sẽ tìm đến thuộc tính specs, nhưng nó chỉ giải nén và tạo ra hai biến mới là ram và color.

Bản thân chữ specs ở đây chỉ là đường dẫn cấu trúc chứ không được khởi tạo như một biến. Do đó, cố tình gọi specs sẽ lập tức ăn lỗi chưa định nghĩa.

- Tại sao sửa copy.specs.ram = 16 lại làm thay đổi luôn cả product.specs.ram của object gốc?
Bản chất của Spread Operator (...): Chỉ thực hiện Shallow Copy (Sao chép nông). Nghĩa là nó chỉ sao chép giá trị của các thuộc tính ở tầng cấp độ 1 (tầng cao nhất).

Đối với các thuộc tính là kiểu dữ liệu nguyên thủy (Primitive) như name (String) hay price (Number), giá trị của chúng sẽ được sao chép hoàn toàn sang ô nhớ mới độc lập. Vì vậy, thay đổi updated.price không làm ảnh hưởng đến product.price gốc.

Tuy nhiên, đối với các thuộc tính phức tạp dạng lồng nhau (Nested Object) như thằng specs, toán tử ... chỉ sao chép cái địa chỉ vùng nhớ (tham chiếu - reference) của nó sang object mới mà thôi.

Hệ quả: Lúc này, cả product.specs và copy.specs đều đang trỏ chung vào cùng một ngôi nhà dữ liệu trên bộ nhớ Heap. Do đó, khi bác sửa đổi dữ liệu qua object copy, object gốc product cũng sẽ bị sửa đổi theo y hệt.

## PHẦN C — SUY LUẬN & DEBUG (20 điểm)

## Câu C1 (10đ) — Refactor Code

### Đoạn code sau khi Refactor (Sử dụng Method Chaining + Arrow Functions + Destructuring)

```javascript
const processOrders = orders => 
    orders
        .filter(({ status, total }) => status === "completed" && total > 100000)
        .map(({ id, customer, total }) => ({
            id,
            customer,
            total,
            discount: total * 0.1,
            finalTotal: total * 0.9
        }))
        .sort((a, b) => b.finalTotal - a.finalTotal);

        Giải thích các cải tiến thông minh:
- orders.filter() thay thế vòng lặp lồng if: Sử dụng destructuring lấy luôn status và total để lọc ra các đơn hàng đã hoàn thành ("completed") và có tổng tiền lớn hơn 100,000 ngay trong một dòng điều kiện.

- orders.map() thay thế việc khởi tạo object thủ công: Trực tiếp chuyển đổi cấu trúc phần tử bằng cách bóc tách thuộc tính (id, customer, total), tính toán nhanh tỷ lệ chiết khấu và tổng thanh toán cuối cùng (total * 0.9), sau đó trả về một object mới tinh.

- orders.sort() thay thế thuật toán Bubble Sort: Sử dụng hàm so sánh dạng toán tử trừ (b.finalTotal - a.finalTotal) giúp sắp xếp mảng theo thứ tự giảm dần cực kỳ nhanh gọn và tối ưu hiệu năng.

- Viết siêu ngắn gọn: Nhờ cơ chế implicit return (tự động trả về giá trị mà không cần từ khóa return) của Arrow Function giúp code giảm từ hơn 30 dòng xuống còn vỏn vẹn 9 dòng, cực kỳ sạch đẹp và dễ bảo trì.

## Câu C2 (10đ) — Thiết kế API (Thư viện miniArray)

### 1. Triển khai mã nguồn tự viết các hàm map, filter, reduce

```javascript
const miniArray = {
    /**
     * Hàm map tự viết: Duyệt mảng và biến đổi từng phần tử qua hàm fn
     */
    map(arr, fn) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            // Đẩy phần tử đã qua xử lý bởi hàm callback fn vào mảng mới
            result.push(fn(arr[i], i, arr));
        }
        return result;
    },

    /**
     * Hàm filter tự viết: Giữ lại các phần tử thỏa mãn điều kiện của hàm fn
     */
    filter(arr, fn) {
        const result = [];
        for (let i = 0; i < arr.length; i++) {
            // Nếu hàm callback fn trả về true (thỏa mãn điều kiện)
            if (fn(arr[i], i, arr)) {
                result.push(arr[i]);
            }
        }
        return result;
    },

    /**
     * Hàm reduce tự viết: Tích lũy các phần tử mảng thành một giá trị duy nhất
     */
    reduce(arr, fn, initialValue) {
        let accumulator = initialValue;
        let startIndex = 0;

        // Xử lý Edge Case: Nếu không truyền giá trị khởi tạo (initialValue)
        if (initialValue === undefined) {
            if (arr.length === 0) {
                throw new TypeError("Reduce of empty array with no initial value");
            }
            accumulator = arr[0]; // Lấy luôn phần tử đầu tiên làm biến tích lũy
            startIndex = 1;       // Bắt đầu vòng lặp từ phần tử thứ hai
        }

        // Vòng lặp tích lũy giá trị
        for (let i = startIndex; i < arr.length; i++) {
            accumulator = fn(accumulator, arr[i], i, arr);
        }
        return accumulator;
    }
};

// ==========================================
// KIỂM TRA KẾT QUẢ (TEST CASES CHẠY THỬ)
// ==========================================
console.log("--- TEST THƯ VIỆN MINIARRAY ---");
console.log(miniArray.map([1, 2, 3], x => x * 2));          // Kết quả: [2, 4, 6]
console.log(miniArray.filter([1, 2, 3, 4], x => x > 2));    // Kết quả: [3, 4]
console.log(miniArray.reduce([1, 2, 3, 4], (a, b) => a + b, 0)); // Kết quả: 10