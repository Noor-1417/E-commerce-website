# NoorCart - Premium E-Commerce Platform

A modern, responsive e-commerce website built with HTML, CSS, and Bootstrap 5. Features a beautiful Midnight Blue and Gold theme with complete functionality including product catalog, shopping cart, user authentication, and admin dashboard.

---

## 📋 Project Overview

**NoorCart** is a feature-rich e-commerce platform with 6 main pages and an advanced admin dashboard. The site is fully responsive, works on all devices, and includes dark/light mode toggle.

### Key Features
- ✨ Modern, Card-based Design
- 🎨 Midnight Blue & Gold Theme
- 📱 Fully Responsive (Mobile, Tablet, Desktop)
- 🌙 Dark/Light Mode Toggle
- 🛒 Shopping Cart Functionality
- 💝 Wishlist Integration
- 🔐 User Authentication (Login/Signup)
- 📊 Admin Dashboard with Analytics
- ⚡ Smooth Animations & Hover Effects
- 🔍 Product Search & Filters
- 📈 Sales Charts & Statistics
- 💬 Customer Reviews & Ratings

---

## 📁 Project Structure

```
NoorCart/
├── index.html                 # Home page with hero section & featured products
├── products.html              # Products catalog with filters & search
├── product-detail.html        # Single product details page
├── cart.html                  # Shopping cart & checkout
├── login-signup.html          # Authentication (Login/Register)
├── admin-dashboard.html       # Admin panel with analytics
│
├── css/
│   ├── style.css             # Main stylesheet (all pages)
│   └── admin.css             # Admin dashboard specific styles
│
├── js/
│   └── main.js               # JavaScript functionality & interactions
│
├── assets/                    # Images, icons, etc.
└── README.md                 # This file
```

---

## 🎨 Color Palette & Typography

### Colors
| Color | Hex | Usage |
|-------|-----|-------|
| Background | `#0A1F44` | Dark background |
| Primary Blue | `#132F5E` | Main color |
| Gold/Accent | `#F5B700` | Buttons, highlights |
| Text | `#ffffff` | Light text on dark |
| Text Dark | `#1a1a1a` | Dark text on light |
| Muted | `#6c757d` | Secondary text |

### Fonts
- **Primary Font**: Poppins (for headings)
- **Secondary Font**: Roboto (for body text)
- **Source**: Google Fonts

---

## 📄 Pages Description

### 1. **Home (index.html)**
- Hero section with call-to-action
- Featured products showcase
- Service features (Free Shipping, Secure Payment, Easy Returns)
- Newsletter subscription
- Footer with links and contact info

### 2. **Products (products.html)**
- Product grid with 12 products
- Advanced filtering:
  - Category filters
  - Price range slider
  - Rating filters
  - Stock availability
- Search functionality
- Sorting options (Featured, Price, Rating, Newest)
- Pagination support
- Responsive sidebar

### 3. **Product Details (product-detail.html)**
- Large product image with thumbnails
- Product title, rating, and price
- Product features list
- Size and color selection
- Quantity selector
- Add to cart and wishlist buttons
- Product specifications table
- Customer reviews section
- Related products carousel

### 4. **Shopping Cart (cart.html)**
- Cart items display
- Quantity adjustment
- Item removal
- Order summary with calculations
- Discount code input
- Checkout button
- PayPal integration
- Continue shopping link

### 5. **Login/Signup (login-signup.html)**
- Two-tab interface:
  - **Login Form**: Email, password, remember me, forgot password
  - **Sign Up Form**: Name, email, password, confirm password
- Social login options (Google, Facebook)
- Form validation
- Responsive design
- Elegant card layout

### 6. **Admin Dashboard (admin-dashboard.html)**
- Dark sidebar navigation
- Dashboard statistics:
  - Total Sales
  - Total Orders
  - Total Customers
  - Product Count
- Sales overview chart
- Top categories breakdown
- Recent orders table
- User statistics
- Inventory status
- Notifications and messages
- User profile dropdown
- Responsive admin layout

---

## 🎯 Features Explained

### Dark/Light Mode Toggle
- Click the moon/sun icon in navbar
- Theme preference saved to localStorage
- Smooth transition between modes
- Affects all pages and components

### Shopping Cart System
- LocalStorage-based cart management
- Persistent across sessions
- Add/remove items
- Quantity adjustment
- Real-time total calculation

### Wishlist Functionality
- Add/remove items from wishlist
- Saved to localStorage
- Visual feedback with gold highlight
- Works on all product cards

### Product Filtering
- Category filters (Electronics, Fashion, Accessories, etc.)
- Price range slider
- Star rating filters
- In-stock filter
- Search by product name
- Multiple sorting options

### Responsive Design
- Mobile-first approach
- Breakpoints:
  - XS: < 576px
  - SM: 576px - 768px
  - MD: 768px - 992px
  - LG: 992px - 1200px
  - XL: ≥ 1200px
- Adaptive images and layouts
- Touch-friendly buttons

### Admin Dashboard Features
- Sidebar navigation with submenu
- Multiple stat cards with icons
- Chart.js integration for sales analytics
- Category performance breakdown
- Recent orders table
- User statistics
- Inventory management view
- Search bar in header
- Notifications and messages
- Responsive admin layout

---

## 🚀 How to Use

### Opening the Website
1. Navigate to the NoorCart folder
2. Open `index.html` in your web browser
3. Click on navigation links to browse different pages

### Shopping
1. Go to Products page to browse items
2. Use filters and search to find products
3. Click "View Details" for product information
4. Click "Add to Cart" to add items
5. Go to Cart page to review items
6. Proceed to checkout

### Admin Access
1. Open `admin-dashboard.html` in browser
2. View sales statistics
3. Manage products and orders
4. Check user statistics
5. Monitor inventory

### Dark Mode
1. Click the moon icon in top navbar
2. Site automatically switches to dark mode
3. Your preference is saved

---

## 💻 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling, Flexbox, Grid
- **Bootstrap 5**: Responsive framework
- **JavaScript (Vanilla)**: No frameworks required
- **Chart.js**: Analytics charts
- **Bootstrap Icons**: Icon library
- **Google Fonts**: Typography

### Key JavaScript Features
- Theme toggle with localStorage
- Cart management
- Wishlist functionality
- Product filtering and sorting
- Form validation
- Smooth scrolling
- Toast notifications
- Modal handling
- Admin sidebar navigation

### CSS Features
- CSS Variables for easy theming
- Dark mode support
- Smooth transitions and animations
- Hover effects on all interactive elements
- Responsive grid layouts
- Soft shadows and rounded corners
- Custom scrollbar styling

---

## 🔧 Customization Guide

### Change Brand Name
Search for "NoorCart" and replace with your brand name in all HTML files.

### Change Colors
Update the root variables in `css/style.css`:
```css
:root {
    --bg-dark: #0A1F44;
    --bg-primary: #132F5E;
    --color-gold: #F5B700;
    /* ... */
}
```

### Add Products
Duplicate product card HTML and update details:
```html
<div class="col-lg-3 col-md-6">
    <div class="product-card">
        <!-- Duplicate and modify content -->
    </div>
</div>
```

### Modify Navigation Links
Edit the navbar links in the `<nav>` section of HTML files.

### Customize Admin Sidebar
Edit sidebar navigation in `admin-dashboard.html` to add/remove menu items.

---

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🎨 Design Features

### Typography
- Clean, modern font pairing
- Proper hierarchy with varying sizes
- Good contrast for readability
- Responsive font sizes

### Spacing
- Consistent padding and margins
- Breathing room around elements
- Proper component separation

### Animations
- Smooth hover effects
- Card elevation on hover
- Page transitions
- Button animations
- Icon animations

### Accessibility
- Semantic HTML structure
- Proper form labels
- Color contrast compliance
- Keyboard navigation support
- ARIA labels where needed

---

## 💡 Tips & Best Practices

1. **Keep it Clean**: Remove unused code regularly
2. **Browser Testing**: Test on multiple devices
3. **Performance**: Optimize images and lazy load content
4. **SEO**: Add proper meta tags and descriptions
5. **Accessibility**: Ensure keyboard navigation works
6. **Mobile First**: Design for mobile, scale up for desktop
7. **Dark Mode**: Test both light and dark modes
8. **Forms**: Always validate user input
9. **Security**: Never store sensitive data in localStorage
10. **Updates**: Keep Bootstrap and libraries updated

---

## 📝 Code Quality

- **Clean Code**: Well-organized and commented
- **DRY Principle**: No unnecessary repetition
- **Consistent Naming**: Clear variable and class names
- **Proper Structure**: Semantic HTML hierarchy
- **CSS Organization**: Grouped by component
- **JavaScript Modular**: Functions organized by feature

---

## 🔐 Security Notes

- No sensitive data stored in localStorage (demo only)
- Form validation on client-side
- In production, add server-side validation
- Use HTTPS for payment processing
- Sanitize all user inputs
- Implement proper authentication

---

## 📞 Support & Customization

For modifications or extensions:
1. Edit HTML files to change structure
2. Update CSS for styling changes
3. Modify JavaScript for functionality
4. Add Bootstrap classes for quick styling
5. Reference Bootstrap documentation for components

---

## 📚 Resources

- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/)
- [Bootstrap Icons](https://icons.getbootstrap.com/)
- [Google Fonts](https://fonts.google.com/)
- [Chart.js Documentation](https://www.chartjs.org/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## 📄 License

This template is free to use and modify for personal and commercial projects.

---

## 🎉 Conclusion

NoorCart is a complete, production-ready e-commerce template. It's fully responsive, beautifully designed, and includes all essential features for an online store. Use it as a starting point for your next e-commerce project!

**Built with ❤️ | Version 1.0 | 2026**

---

## Quick Start Checklist

- [ ] Open index.html in browser
- [ ] Toggle dark mode with moon icon
- [ ] Browse products page
- [ ] Add items to cart
- [ ] Check admin dashboard
- [ ] Test responsive design (resize browser)
- [ ] Test on mobile device
- [ ] Customize colors to match brand
- [ ] Update content with real products
- [ ] Add your logo and images

---

Enjoy building with NoorCart! 🚀
