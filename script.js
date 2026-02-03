// --- CÂU 1: Khai báo constructor function Product ---
function Product(id, name, price, quantity, category, isAvailable) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.quantity = quantity;
    this.category = category;
    this.isAvailable = isAvailable;
}

// --- CÂU 2: Khởi tạo mảng products (ít nhất 6 SP, 2 danh mục) ---
const products = [
    new Product(1, "Laptop Dell XPS 15", 45000000, 5, "Laptop", true),
    new Product(2, "Chuột Logitech G102", 400000, 50, "Accessories", true),
    new Product(3, "Bàn phím cơ Keychron", 2500000, 0, "Accessories", true), // Hết hàng
    new Product(4, "Màn hình LG UltraGear", 8000000, 10, "Monitor", false), // Ngừng bán
    new Product(5, "Tai nghe Sony WH-1000XM5", 7000000, 15, "Accessories", true),
    new Product(6, "MacBook Air M2", 28000000, 8, "Laptop", true)
];

// --- CÂU 3: Tạo mảng mới chỉ chứa name và price ---
const nameAndPrice = products.map(product => {
    return { name: product.name, price: product.price };
});
console.log("Câu 3 (Name & Price):", nameAndPrice);

// --- CÂU 4: Lọc sản phẩm còn hàng (quantity > 0) ---
const availableStock = products.filter(product => product.quantity > 0);
console.log("Câu 4 (Còn hàng):", availableStock);

// --- CÂU 5: Kiểm tra có ít nhất 1 sản phẩm giá trên 30.000.000 ---
// Sử dụng hàm some() trả về true nếu có ít nhất 1 phần tử thỏa mãn
const hasExpensiveProduct = products.some(product => product.price > 30000000);
console.log("Câu 5 (Có SP > 30tr không?):", hasExpensiveProduct);

// --- CÂU 6: Kiểm tra tất cả SP danh mục "Accessories" có đang bán không ---
// B1: Lọc ra Accessories -> B2: Dùng every() kiểm tra isAvailable
const allAccessoriesAvailable = products
    .filter(product => product.category === "Accessories")
    .every(product => product.isAvailable === true);
console.log("Câu 6 (Tất cả phụ kiện đang bán?):", allAccessoriesAvailable);

// --- CÂU 7: Tính tổng giá trị kho hàng (price * quantity) ---
// Sử dụng reduce() để tính tổng dồn
const totalInventoryValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);
console.log("Câu 7 (Tổng giá trị kho):", totalInventoryValue.toLocaleString() + " VND");

// --- CÂU 8: Dùng for...of in ra: Tên - Danh mục - Trạng thái ---
console.log("\n--- Câu 8: Danh sách sản phẩm ---");
for (const product of products) {
    const status = product.isAvailable ? "Đang bán" : "Ngừng bán";
    console.log(`${product.name} - ${product.category} - ${status}`);
}

// --- CÂU 9: Dùng for...in in tên thuộc tính và giá trị ---
// Demo với sản phẩm đầu tiên trong danh sách
console.log("\n--- Câu 9: Chi tiết thuộc tính (Demo SP đầu tiên) ---");
const firstProduct = products[0];
for (const key in firstProduct) {
    console.log(`${key}: ${firstProduct[key]}`);
}

// --- CÂU 10: Lấy danh sách tên các SP đang bán VÀ còn hàng ---
const sellableProductNames = products
    .filter(p => p.isAvailable === true && p.quantity > 0)
    .map(p => p.name);
console.log("\nCâu 10 (Tên SP đang bán & còn hàng):", sellableProductNames);