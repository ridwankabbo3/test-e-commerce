const productImages = [
    "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&q=80",
    "https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=400&q=80",
    "https://images.unsplash.com/photo-1546548970-71785318a17b?w=400&q=80",
    "https://images.unsplash.com/photo-1518977822534-7049a61ee0c2?w=400&q=80",
    "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80",
    "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=400&q=80",
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80",
    "https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400&q=80",
    "https://images.unsplash.com/photo-1566736571848-bd0e65e88b28?w=400&q=80",
    "https://images.unsplash.com/photo-1447175008436-054170c2e979?w=400&q=80",
    "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=400&q=80",
    "https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=400&q=80",
];

export const products = [
    // Vegetables
    { id: 1, name: "Organic Broccoli Crown", category: "vegetables", price: 3.99, originalPrice: 5.49, rating: 4.7, reviews: 128, image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=400&q=80", badge: "organic", description: "Freshly harvested organic broccoli, rich in vitamins C and K. Perfect for stir-fries and salads.", stock: 50, weight: "500g", origin: "Local Farm" },
    { id: 2, name: "Cherry Tomatoes Pack", category: "vegetables", price: 2.49, originalPrice: 3.29, rating: 4.5, reviews: 89, image: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80", badge: "sale", description: "Sweet and juicy cherry tomatoes, perfect for salads and snacking.", stock: 80, weight: "400g", origin: "Greenhouse" },
    { id: 3, name: "Baby Spinach Bundle", category: "vegetables", price: 1.99, originalPrice: null, rating: 4.6, reviews: 64, image: "https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&q=80", badge: "new", description: "Tender baby spinach leaves, washed and ready to eat. High in iron and antioxidants.", stock: 60, weight: "300g", origin: "Organic Farm" },
    { id: 4, name: "Rainbow Bell Peppers", category: "vegetables", price: 4.29, originalPrice: 5.99, rating: 4.8, reviews: 102, image: "https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=400&q=80", badge: "sale", description: "Colorful mix of red, yellow and green bell peppers. Packed with vitamin C.", stock: 45, weight: "600g", origin: "Local Farm" },
    { id: 5, name: "English Cucumber", category: "vegetables", price: 1.49, originalPrice: null, rating: 4.3, reviews: 47, image: "https://images.unsplash.com/photo-1568584711075-3d021a7c3ca3?w=400&q=80", badge: null, description: "Crisp and refreshing English cucumbers, seedless and great for salads.", stock: 70, weight: "1 piece", origin: "Greenhouse" },
    { id: 6, name: "Organic Carrots Bag", category: "vegetables", price: 2.19, originalPrice: 2.99, rating: 4.4, reviews: 83, image: "https://images.unsplash.com/photo-1447175008436-054170c2e979?w=400&q=80", badge: "organic", description: "Sweet organic carrots, great for snacking, juicing, and cooking.", stock: 90, weight: "1kg", origin: "Organic Farm" },

    // Fruits
    { id: 7, name: "Honey Crisp Apples", category: "fruits", price: 5.99, originalPrice: 7.49, rating: 4.9, reviews: 215, image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&q=80", badge: "hot", description: "Crisp and sweet Honey Crisp apples. The perfect balance of tart and sweet.", stock: 60, weight: "1.5kg", origin: "Washington" },
    { id: 8, name: "Organic Bananas", category: "fruits", price: 1.89, originalPrice: null, rating: 4.6, reviews: 178, image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=400&q=80", badge: "organic", description: "Perfectly ripe organic bananas. High in potassium and natural energy.", stock: 100, weight: "1 bunch (~5pcs)", origin: "Ecuador" },
    { id: 9, name: "Fresh Strawberries", category: "fruits", price: 4.49, originalPrice: 5.99, rating: 4.8, reviews: 192, image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80", badge: "sale", description: "Sweet, juicy strawberries perfect for desserts, smoothies, or eating fresh.", stock: 40, weight: "500g", origin: "California" },
    { id: 10, name: "Mango Ataulfo", category: "fruits", price: 3.29, originalPrice: null, rating: 4.7, reviews: 134, image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=400&q=80", badge: "new", description: "Buttery, sweet Ataulfo mangoes with virtually no fibers. A tropical treat.", stock: 35, weight: "400g", origin: "Mexico" },
    { id: 11, name: "Blueberry Pint", category: "fruits", price: 5.49, originalPrice: 6.99, rating: 4.9, reviews: 267, image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=400&q=80", badge: "sale", description: "Plump and juicy blueberries packed with antioxidants. Superfood power!", stock: 55, weight: "340g", origin: "Oregon" },
    { id: 12, name: "Seedless Watermelon", category: "fruits", price: 8.99, originalPrice: 11.99, rating: 4.5, reviews: 88, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80", badge: "sale", description: "Refreshing whole seedless watermelon. The perfect summer fruit.", stock: 20, weight: "~5kg", origin: "Florida" },

    // Dairy
    { id: 13, name: "Organic Whole Milk", category: "dairy", price: 4.29, originalPrice: null, rating: 4.6, reviews: 143, image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400&q=80", badge: "organic", description: "Fresh organic whole milk from grass-fed cows. Rich and creamy taste.", stock: 80, weight: "1L", origin: "Local Dairy" },
    { id: 14, name: "Greek Yogurt Plain", category: "dairy", price: 3.49, originalPrice: 4.29, rating: 4.8, reviews: 196, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80", badge: "hot", description: "Thick and creamy Greek yogurt, high in protein. Perfect for breakfast or snacks.", stock: 60, weight: "500g", origin: "Local Dairy" },
    { id: 15, name: "Free Range Eggs Dozen", category: "dairy", price: 5.99, originalPrice: 7.49, rating: 4.7, reviews: 211, image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=400&q=80", badge: "sale", description: "Farm-fresh free-range eggs from happy hens. Rich yolks, great flavor.", stock: 70, weight: "12 eggs", origin: "Local Farm" },
    { id: 16, name: "Cheddar Cheese Block", category: "dairy", price: 6.49, originalPrice: null, rating: 4.5, reviews: 89, image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=400&q=80", badge: null, description: "Aged sharp cheddar cheese with bold flavor. Great for sandwiches and cooking.", stock: 50, weight: "400g", origin: "Wisconsin" },

    // Bakery
    { id: 17, name: "Sourdough Loaf", category: "bakery", price: 6.99, originalPrice: null, rating: 4.9, reviews: 324, image: "https://images.unsplash.com/photo-1585478259715-876acc5be8eb?w=400&q=80", badge: "hot", description: "Artisan sourdough bread with crispy crust and chewy interior. Baked fresh daily.", stock: 25, weight: "850g", origin: "Artisan Bakery" },
    { id: 18, name: "Blueberry Muffin 4-Pack", category: "bakery", price: 4.49, originalPrice: 5.99, rating: 4.6, reviews: 87, image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=400&q=80", badge: "sale", description: "Moist blueberry muffins loaded with fresh blueberries. A perfect breakfast treat.", stock: 30, weight: "4 pcs", origin: "In-house Bakery" },
    { id: 19, name: "Whole Wheat Bread", category: "bakery", price: 3.99, originalPrice: null, rating: 4.4, reviews: 65, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80", badge: null, description: "Hearty whole wheat bread, perfect for great sandwiches. High in fiber.", stock: 40, weight: "700g", origin: "Local Bakery" },
    { id: 20, name: "Croissant Bundle x6", category: "bakery", price: 7.49, originalPrice: 9.99, rating: 4.8, reviews: 152, image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&q=80", badge: "sale", description: "Buttery, flaky French-style croissants. Perfect for breakfast or brunch.", stock: 20, weight: "6 pcs", origin: "Artisan Bakery" },

    // Beverages
    { id: 21, name: "Green Smoothie Bottle", category: "beverages", price: 4.99, originalPrice: null, rating: 4.5, reviews: 78, image: "https://images.unsplash.com/photo-1553530666-ba11a90bb0ae?w=400&q=80", badge: "new", description: "Cold-pressed green smoothie with spinach, apple, ginger and lemon. Nutrient-packed.", stock: 45, weight: "473ml", origin: "Cold Press Co." },
    { id: 22, name: "Fresh Orange Juice", category: "beverages", price: 5.49, originalPrice: 6.99, rating: 4.7, reviews: 143, image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80", badge: "sale", description: "Freshly squeezed pure orange juice. No added sugars or preservatives.", stock: 35, weight: "1L", origin: "Fresh Squeeze" },
    { id: 23, name: "Kombucha Ginger Lemon", category: "beverages", price: 3.99, originalPrice: null, rating: 4.6, reviews: 96, image: "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?w=400&q=80", badge: "hot", description: "Raw kombucha with ginger and lemon. Probiotic-rich and naturally effervescent.", stock: 60, weight: "355ml", origin: "Brew Lab" },
    { id: 24, name: "Coconut Water Pack 4", category: "beverages", price: 8.99, originalPrice: 11.49, rating: 4.5, reviews: 72, image: "https://images.unsplash.com/photo-1571950006739-33e2e0e1c3a1?w=400&q=80", badge: "sale", description: "Pure coconut water, nature's sports drink. Hydrating and full of electrolytes.", stock: 50, weight: "4 x 330ml", origin: "Thailand" },

    // Snacks
    { id: 25, name: "Mixed Nuts Premium Bag", category: "snacks", price: 9.99, originalPrice: 13.49, rating: 4.8, reviews: 234, image: "https://images.unsplash.com/photo-1599599810694-b5b37304c041?w=400&q=80", badge: "sale", description: "Premium mix of almonds, cashews, walnuts and pecans. No salt added.", stock: 70, weight: "500g", origin: "USA" },
    { id: 26, name: "Dark Chocolate Bar 85%", category: "snacks", price: 3.49, originalPrice: null, rating: 4.7, reviews: 189, image: "https://images.unsplash.com/photo-1549007953-2f2dc0b24019?w=400&q=80", badge: "new", description: "Rich, velvety 85% dark chocolate. Antioxidant-rich and indulgent.", stock: 80, weight: "90g", origin: "Belgium" },
    { id: 27, name: "Kale Chips Sea Salt", category: "snacks", price: 4.29, originalPrice: 5.49, rating: 4.4, reviews: 57, image: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?w=400&q=80", badge: "sale", description: "Crispy baked kale chips seasoned with sea salt. A healthy, crunchy snack.", stock: 55, weight: "75g", origin: "USA" },
    { id: 28, name: "Hummus & Veggie Box", category: "snacks", price: 5.99, originalPrice: null, rating: 4.6, reviews: 91, image: "https://images.unsplash.com/photo-1637953763461-cdf9066a78f2?w=400&q=80", badge: "hot", description: "Fresh classic hummus with a selection of colorful veggie dippers.", stock: 30, weight: "300g", origin: "Local Kitchen" },

    // Meat & Fish
    { id: 29, name: "Atlantic Salmon Fillet", category: "meat", price: 12.99, originalPrice: 16.99, rating: 4.8, reviews: 167, image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80", badge: "sale", description: "Premium Atlantic salmon fillet. Rich in Omega-3 fatty acids. Sustainably sourced.", stock: 30, weight: "400g", origin: "Norway" },
    { id: 30, name: "Chicken Breast Skinless", category: "meat", price: 8.49, originalPrice: null, rating: 4.6, reviews: 213, image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=400&q=80", badge: null, description: "Lean, antibiotic-free chicken breast. High in protein and low in fat.", stock: 50, weight: "500g", origin: "Local Farm" },
    { id: 31, name: "Grass-Fed Ground Beef", category: "meat", price: 10.99, originalPrice: 13.99, rating: 4.7, reviews: 145, image: "https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=400&q=80", badge: "sale", description: "Lean ground beef from 100% grass-fed cattle. Ideal for burgers and meatballs.", stock: 40, weight: "500g", origin: "Montana" },
    { id: 32, name: "Wild Shrimp Large", category: "meat", price: 14.99, originalPrice: 18.99, rating: 4.5, reviews: 88, image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400&q=80", badge: "sale", description: "Large wild-caught shrimp, peeled and deveined. Frozen at peak freshness.", stock: 25, weight: "400g", origin: "Gulf" },

    // Organic
    { id: 33, name: "Organic Quinoa", category: "organic", price: 7.99, originalPrice: 9.99, rating: 4.7, reviews: 132, image: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400&q=80", badge: "organic", description: "Certified organic white quinoa. A complete protein with all essential amino acids.", stock: 60, weight: "500g", origin: "Bolivia" },
    { id: 34, name: "Organic Avocado 3-Pack", category: "organic", price: 5.49, originalPrice: 6.99, rating: 4.8, reviews: 243, image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&q=80", badge: "hot", description: "Perfectly ripe organic Hass avocados. Creamy and rich in healthy fats.", stock: 45, weight: "3 pcs", origin: "Mexico" },
    { id: 35, name: "Organic Olive Oil", category: "organic", price: 13.99, originalPrice: null, rating: 4.9, reviews: 187, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400&q=80", badge: "organic", description: "Extra virgin cold-pressed organic olive oil. Rich flavor and packed with antioxidants.", stock: 35, weight: "500ml", origin: "Greece" },
    { id: 36, name: "Organic Honey Raw", category: "organic", price: 9.49, originalPrice: 11.99, rating: 4.8, reviews: 211, image: "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80", badge: "sale", description: "Raw unfiltered organic honey with natural enzymes and antioxidants intact.", stock: 55, weight: "350g", origin: "Local Beekeeper" },
];

export const getFeaturedProducts = () => products.filter((_, i) => i % 3 === 0).slice(0, 8);
export const getNewArrivals = () => products.filter(p => p.badge === 'new' || p.id > 28).slice(0, 8);
export const getBestSellers = () => products.filter(p => p.reviews > 150).slice(0, 8);
export const getFlashDeals = () => products.filter(p => p.badge === 'sale' && p.originalPrice).slice(0, 6);
export const getProductsByCategory = (cat) => cat === 'all' ? products : products.filter(p => p.category === cat);
export const getProductById = (id) => products.find(p => p.id === parseInt(id));
export const getRelatedProducts = (product) => products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
