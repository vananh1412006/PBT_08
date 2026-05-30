// ==========================================
// CÁC HÀM HIGHER-ORDER FUNCTIONS THEO YÊU CẦU
// ==========================================

// 1. pipe() — Nối chuỗi các hàm (Thực thi tuần tự từ trái qua phải)
function pipe(...fns) {
    // Trả về một hàm nhận vào giá trị ban đầu (x)
    return function(initialValue) {
        // Dùng reduce để luân chuyển kết quả đầu ra của hàm trước làm đầu vào hàm sau
        return fns.reduce((currentValue, currentFn) => currentFn(currentValue), initialValue);
    };
}

// 2. memoize() — Lưu trữ (Cache) kết quả để tránh tính toán lại
function memoize(fn) {
    // Khởi tạo một đối tượng cache private nhờ vào cơ chế Closure
    const cache = {};
    
    return function(...args) {
        // Chuyển mảng tham số đầu vào thành một chuỗi string để làm Key cho cache
        const key = JSON.stringify(args);
        
        // Nếu tìm thấy Key này trong kho lưu trữ thì trả về luôn kết quả cũ
        if (key in cache) {
            return cache[key];
        }
        
        // Nếu chưa có, tiến hành tính toán và lưu kết quả vào kho cache
        const result = fn(...args);
        cache[key] = result;
        return result;
    };
}

// 3. debounce() — Chờ người dùng ngừng hành động trong khoảng delay mới thực thi
function debounce(fn, delay) {
    let timeoutId = null;
    
    return function(...args) {
        // Mỗi lần hàm này được gọi, lập tức xóa bộ đếm thời gian cũ
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        
        // Thiết lập một bộ đếm thời gian mới tinh
        timeoutId = setTimeout(() => {
            fn(...args);
        }, delay);
    };
}

// 4. retry() — Tự động thực hiện lại hàm không đồng bộ (Async) nếu xảy ra lỗi
async function retry(fn, maxAttempts = 3) {
    let lastError = null;
    
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            // Thử thực thi hàm và trả về kết quả luôn nếu thành công
            return await fn();
        } catch (error) {
            lastError = error;
            console.warn(`[Retry] Lần thử thứ ${attempt} thất bại. Lỗi: ${error.message}`);
            
            // Nếu là lần thử cuối cùng rồi mà vẫn lỗi thì không đợi nữa, thoát vòng lặp
            if (attempt === maxAttempts) break;
        }
    }
    
    // Nếu nỗ lực vượt quá số lần cho phép, quăng lỗi cuối cùng ra ngoài
    throw new Error(`Đã thử lại ${maxAttempts} lần nhưng vẫn thất bại! Lỗi gốc: ${lastError.message}`);
}

// ==========================================
// BỘ KỊCH BẢN CHẠY THỬ (TEST CASES CỦA THẦY)
// ==========================================

console.log("--- 1. TEST PIPE FUNCTION ---");
const processPipeline = pipe(
    x => x * 2,        // 5 → 10
    x => x + 10,       // 10 → 20
    x => x.toString(), // 20 → "20"
    x => "Kết quả: " + x
);
console.log(processPipeline(5)); // Kỳ vọng: "Kết quả: 20"


console.log("\n--- 2. TEST MEMOIZE FUNCTION ---");
const expensiveCalc = memoize((n) => {
    console.log("Đang tính toán một tác vụ siêu nặng...");
    let result = 0;
    for (let i = 0; i < n; i++) result += i;
    return result;
});
console.log("Lượt chạy 1:", expensiveCalc(1000000)); // Hiện chữ "Đang tính..."
console.log("Lượt chạy 2:", expensiveCalc(1000000)); // Lấy trực tiếp từ Cache, không in chữ "Đang tính..."


console.log("\n--- 3. TEST DEBOUNCE FUNCTION ---");
const search = debounce((query) => {
    console.log("Searching API with query:", query);
}, 500);

// Gọi liên tục nhiều lần mô phỏng người dùng gõ phím cực nhanh
search("a");
search("ap");
search("app");
search("apple"); // Chỉ lần gọi cuối cùng này mới được thực thi sau 500ms dừng gõ


console.log("\n--- 4. TEST RETRY FUNCTION ---");
// Mô phỏng một hàm tải dữ liệu mạng không ổn định (Tỷ lệ lỗi 70%)
let countCall = 0;
const unstableFetch = async () => {
    countCall++;
    if (countCall < 3) {
        throw new Error("Lỗi kết nối mạng Gateway Timeout 504");
    }
    return { status: 200, data: "Dữ liệu máy chủ trả về thành công!" };
};

// Chạy thử hàm tự động gọi lại
(async () => {
    try {
        const result = await retry(unstableFetch, 3);
        console.log("Kết quả nhận được cuối cùng từ hàm retry:", result);
    } catch (err) {
        console.error(err.message);
    }
})();