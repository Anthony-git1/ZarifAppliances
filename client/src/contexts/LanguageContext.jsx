import { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

const translations = {
  en: {
    // Navigation
    companyName: 'Zarif Appliances',
    home: 'Home',
    categories: 'Categories',
    products: 'Products',
    productsExpectations: 'What to expect: featured models, key specifications, and current prices.',
    categoryExpectations: 'What to expect: top picks, detailed specs, and the latest prices in this category.',
    allCategories: 'All categories',
    allProducts: 'All Products',
    about: 'About',
    contact: 'Contact',
    
    // Location & Delivery
    deliveringTo: 'Delivering to',
    
    // Search
    searchPlaceholder: 'What are you looking for?',
    search: 'Search',
    
    // User Actions
    cart: 'Cart',
    wishlist: 'Wishlist',
    account: 'Account',
    myAccount: 'My Account',
    myOrders: 'My Orders',
    settings: 'Settings',
    logout: 'Logout',
    
    // Cart & Wishlist
    emptyCart: 'Your cart is empty',
    emptyWishlist: 'Your wishlist is empty',
    addItemsToCart: 'Start adding items to your shopping cart',
    addItemsToWishlist: 'Save items you love for later',
    continueShopping: 'Continue Shopping',
    
    // Product Details
    price: 'Price',
    brand: 'Brand',
    description: 'Description',
    specifications: 'Specifications',
    variants: 'Variants',
    inStock: 'In Stock',
    outOfStock: 'Out of Stock',
    addToCart: 'Add to Cart',
    buyNow: 'Buy Now',
    
    // Filters
    filters: 'Filters',
    priceRange: 'Price Range',
    minPrice: 'Min Price',
    maxPrice: 'Max Price',
    applyFilters: 'Apply Filters',
    clearFilters: 'Clear Filters',
    
    // General
    loading: 'Loading...',
    error: 'Error',
    productNotFound: 'Product not found',
    noProductsFound: 'No products found',
    back: 'Back',
    menu: 'Menu',
    
    // About Page
    aboutTitle: 'About Us',
    aboutCompany: 'About Zarif Appliances',
    aboutDesc1: 'Zarif Appliances is your trusted destination for high-quality home appliances in Egypt.',
    aboutDesc2: 'We offer a wide range of products from leading brands at competitive prices.',
    whyUs: 'Why Choose Us?',
    competitivePrices: 'Competitive Prices',
    warranty: 'Warranty on All Products',
    excellentService: 'Excellent Customer Service',
    
    // Contact Page
    contactTitle: 'Contact Us',
    contactSubtitle: 'Get in touch with us',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    followUs: 'Follow Us',
  },
  ar: {
    // Navigation
    companyName: 'ظريف للأجهزة المنزلية',
    home: 'الرئيسية',
    categories: 'الفئات',
    products: 'المنتجات',
    productsExpectations: 'ما الذي ستجده: موديلات مميزة، مواصفات أساسية، وأسعار محدثة.',
    categoryExpectations: 'ما الذي ستجده: أفضل الاختيارات، مواصفات تفصيلية، وأحدث الأسعار في هذه الفئة.',
    allCategories: 'جميع الفئات',
    allProducts: 'جميع المنتجات',
    about: 'من نحن',
    contact: 'اتصل بنا',
    
    // Location & Delivery
    deliveringTo: 'التوصيل إلى',
    
    // Search
    searchPlaceholder: 'ماذا تبحث عنه؟',
    search: 'بحث',
    
    // User Actions
    cart: 'السلة',
    wishlist: 'المفضلة',
    account: 'الحساب',
    myAccount: 'حسابي',
    myOrders: 'طلباتي',
    settings: 'الإعدادات',
    logout: 'تسجيل الخروج',
    
    // Cart & Wishlist
    emptyCart: 'سلة التسوق فارغة',
    emptyWishlist: 'قائمة المفضلة فارغة',
    addItemsToCart: 'ابدأ بإضافة المنتجات إلى سلة التسوق',
    addItemsToWishlist: 'احفظ المنتجات التي تحبها',
    continueShopping: 'متابعة التسوق',
    
    // Product Details
    price: 'السعر',
    brand: 'الماركة',
    description: 'الوصف',
    specifications: 'المواصفات',
    variants: 'الأنواع',
    inStock: 'متوفر',
    outOfStock: 'غير متوفر',
    addToCart: 'أضف للسلة',
    buyNow: 'اشتري الآن',
    
    // Filters
    filters: 'الفلاتر',
    priceRange: 'نطاق السعر',
    minPrice: 'أقل سعر',
    maxPrice: 'أعلى سعر',
    applyFilters: 'تطبيق الفلاتر',
    clearFilters: 'مسح الفلاتر',
    
    // General
    loading: 'جاري التحميل...',
    error: 'خطأ',
    productNotFound: 'المنتج غير موجود',
    noProductsFound: 'لا توجد منتجات',
    back: 'رجوع',
    menu: 'القائمة',
    
    // About Page
    aboutTitle: 'من نحن',
    aboutCompany: 'عن ظريف للأجهزة المنزلية',
    aboutDesc1: 'ظريف للأجهزة المنزلية هي وجهتك الموثوقة للأجهزة المنزلية عالية الجودة في مصر.',
    aboutDesc2: 'نقدم مجموعة واسعة من المنتجات من العلامات التجارية الرائدة بأسعار تنافسية.',
    whyUs: 'لماذا تختارنا؟',
    competitivePrices: 'أسعار تنافسية',
    warranty: 'ضمان على جميع المنتجات',
    excellentService: 'خدمة عملاء ممتازة',
    
    // Contact Page
    contactTitle: 'اتصل بنا',
    contactSubtitle: 'تواصل معنا',
    phone: 'الهاتف',
    email: 'البريد الإلكتروني',
    address: 'العنوان',
    followUs: 'تابعنا',
  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage || 'en';
  });

  useEffect(() => {
    // Update HTML dir and lang attributes
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Save to localStorage
    localStorage.setItem('language', language);
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'en' ? 'ar' : 'en'));
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    t,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};
