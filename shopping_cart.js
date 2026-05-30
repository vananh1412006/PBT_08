/**
 * Khởi tạo một thực thể giỏ hàng sử dụng cơ chế Closure để bao đóng dữ liệu private
 */
function createCart() {
    // Biến private - Chỉ có thể truy cập thông qua các phương thức bên dưới
    let items = [];
    let currentDiscountCode = "";

    return {
        // 1. Thêm sản phẩm (nếu sản phẩm đã tồn tại -> tăng quantity)
        addItem(product, quantity = 1) {
            if (quantity <= 0) return;
            
            // Tìm xem sản phẩm đã có trong giỏ hàng chưa bằng phương thức find
            const existingItem = items.find(item => item.id === product.id);
            
            if (existingItem) {
                existingItem.quantity += quantity;
            } else {
                // Sử dụng toán tử spread để tạo bản sao sản phẩm và gán số lượng ban đầu
                items.push({ ...product, quantity: quantity });
            }
        },
        
        // 2. Xóa sản phẩm theo id
        removeItem(productId) {
            items = items.filter(item => item.id !== productId);
        },
        
        // 3. Cập nhật số lượng mới cho sản phẩm
        updateQuantity(productId, newQuantity) {
            if (newQuantity <= 0) {
                this.removeItem(productId);
                return;
            }
            const item = items.find(item => item.id === productId);
            if (item) {
                item.quantity = newQuantity;
            }
        },
        
        // 4. Tính tổng tiền (sau khi đã áp dụng mã giảm giá nếu có)
        getTotal() {
            // Tính tổng tiền gốc trước khi giảm giá bằng phương thức reduce
            const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            // Áp dụng quy tắc tính mã giảm giá của thầy
            if (currentDiscountCode === "SALE10") {
                return subtotal * 0.9;  // Giảm 10%
            } else if (currentDiscountCode === "SALE20") {
                return subtotal * 0.8;  // Giảm 20%
            } else if (currentDiscountCode === "FREESHIP") {
                const totalAfterMinus = subtotal - 30000;
                return totalAfterMinus < 0 ? 0 : totalAfterMinus; // Tránh tiền bị âm nếu giỏ hàng nhỏ hơn 30k
            }
            
            return subtotal;
        },
        
        // 5. Áp dụng mã giảm giá vào giỏ hàng
        applyDiscount(code) {
            const validCodes = ["SALE10", "SALE20", "FREESHIP"];
            if (validCodes.includes(code)) {
                currentDiscountCode = code;
                console.log(`\n[Hệ thống] Áp dụng mã giảm giá "${code}" thành công!`);
            } else {
                console.log(`\n[Hệ thống] Mã giảm giá "${code}" không hợp lệ!`);
            }
        },
        
        // 6. Lấy tổng số sản phẩm trong giỏ (tổng tích lũy của thuộc tính quantity)
        getItemCount() {
            return items.reduce((count, item) => count + item.quantity, 0);
        },
        
        // 7. Xóa sạch toàn bộ giỏ hàng
        clearCart() {
            items = [];
            currentDiscountCode = "";
        },

        // 8. In giỏ hàng dạng bảng hộp vuông (Sử dụng padEnd và padStart để căn lề tăm tắp)
        printCart() {
            console.log("┌──────────────────────────────────────────────────────────────┐");
            console.log("│ #  │ Sản phẩm            │ SL │ Đơn giá       │ Tổng         │");
            console.log("├──────────────────────────────────────────────────────────────┤");
            
            items.forEach((item, index) => {
                const stt = String(index + 1).padEnd(2);
                const name = item.name.padEnd(19);
                const sl = String(item.quantity).padStart(2);
                const priceFormatted = item.price.toLocaleString().padStart(13);
                const itemTotalFormatted = (item.price * item.quantity).toLocaleString().padStart(12);
                
                console.log(`│ ${stt} │ ${name} │ ${sl} │ ${priceFormatted} │ ${itemTotalFormatted} │`);
            });
            
            console.log("├──────────────────────────────────────────────────────────────┤");
            const totalText = `Tổng thanh toán: ${this.getTotal().toLocaleString()}đ`;
            console.log("│ " + totalText.padStart(58) + " │");
            console.log("└──────────────────────────────────────────────────────────────┘");
        }
    };
}

// ==========================================
// BỘ KỊCH BẢN CHẠY THỬ (TEST CASES THEO ĐỀ BÀI)
// ==========================================
const cart = createCart();

// Thêm sản phẩm lần đầu
cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1);
cart.addItem({ id: 3, name: "AirPods Pro", price: 6990000 }, 2);

// Thêm trùng sản phẩm iPhone 16 -> Kỳ vọng số lượng cộng dồn lên thành 2
cart.addItem({ id: 1, name: "iPhone 16", price: 25990000 }, 1); 

// In giỏ hàng lần 1 (Chưa giảm giá)
console.log("=== GIỎ HÀNG BAN ĐẦU ===");
cart.printCart();

// Áp dụng mã giảm giá 10% và in lại giỏ hàng
cart.applyDiscount("SALE10");
cart.printCart();

// Kiểm tra số lượng sản phẩm tổng
console.log("Số SP hiện tại trong giỏ:", cart.getItemCount()); // Kỳ vọng: 4

// Thử nghiệm xóa sản phẩm AirPods Pro (id = 3) ra khỏi giỏ
cart.removeItem(3);
console.log("\nSau khi xóa sản phẩm AirPods Pro:");
console.log("Số SP còn lại trong giỏ:", cart.getItemCount()); // Kỳ vọng: 2
cart.printCart();