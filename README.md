# Marasoft Store - Gaming E-commerce Platform

A modern, responsive e-commerce platform built with vanilla HTML, CSS, JavaScript, and PHP, featuring gaming products with integrated Marasoft Pay payment gateway.

## Features

- **User Authentication**: Secure registration and login system
- **Product Catalog**: 30+ gaming products with modern e-commerce UI
- **Shopping Cart**: Persistent cart functionality with localStorage
- **Checkout System**: Integrated Marasoft Pay payment gateway
- **Responsive Design**: Mobile-first design with modern aesthetics
- **Pagination**: Client-side pagination with sorting options
- **Form Validation**: Client and server-side validation

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: PHP 7.4+
- **Database**: SQLite
- **Payment Gateway**: Marasoft Pay
- **Styling**: CSS Grid, Flexbox, CSS Variables

## Project Structure

```
marasoft-store/
├── assets/
│   ├── css/
│   │   ├── base.css          # Base styles and variables
│   │   ├── components.css    # Reusable UI components
│   │   ├── pages.css         # Page-specific styles
│   │   └── style.css         # Main CSS file (imports others)
│   └── js/
│       ├── main.js           # Shopping cart functionality
│       ├── pagination.js     # Product pagination and display
│       ├── cart.js           # Cart page functionality
│       └── checkout.js       # Checkout and payment
├── config/
│   ├── database.php          # Database connection and setup
│   └── store.db              # SQLite database file
├── includes/
│   ├── auth.php              # Authentication helper functions
│   └── functions.php         # Utility functions
├── php/
│   ├── login.php             # User login processing
│   ├── register.php          # User registration processing
│   ├── logout.php            # User logout
│   └── verify_payment.php    # Payment verification
├── marastore_app/            # Android mobile app
├── index.html                # Main product catalog
├── login.html                # User login page
├── register.html             # User registration page
├── cart.html                 # Shopping cart page
└── checkout.html             # Checkout page
```

## Setup Instructions

### Prerequisites

- PHP 7.4 or higher
- Web server (Apache/Nginx) or XAMPP
- Modern web browser

### Installation

1. **Clone or download** the project to your web server directory
2. **Set up web server** (XAMPP recommended for local development)
3. **Navigate** to the project URL in your browser
4. **Database** will be automatically created on first run

### Configuration

#### Marasoft Pay Integration

The project is pre-configured with the provided Marasoft Pay live key:
- **Public Key**: `MSFT_live_S4X0Q0AQOVGR0AAX3I55BKLOUFZM6R0`
- **API Endpoint**: `https://checkout.marasoftpay.com/initiate_transaction`
- **Verification Endpoint**: `https://checkout.marasoftpay.com/verify_transaction`

#### Customization

To modify the product catalog:
1. Edit `assets/js/pagination.js`
2. Modify the `getGamingProducts()` method
3. Update product data, images, and pricing

To change page size options:
1. Edit `assets/js/pagination.js`
2. Modify the `itemsPerPage` property and page size selector options

To customize styling:
1. Edit CSS variables in `assets/css/base.css`
2. Modify component styles in `assets/css/components.css`
3. Update page-specific styles in `assets/css/pages.css`

## Usage

### User Registration
1. Navigate to `/register.html`
2. Fill in required information
3. Confirm password
4. Submit to create account

### Shopping Experience
1. Browse gaming products on the main page
2. Use pagination and sorting options
3. Add items to cart
4. Proceed to checkout
5. Complete payment via Marasoft Pay

### Admin Features
- User management through database
- Product catalog management
- Order tracking and management

## Mobile App

The project includes an Android mobile app (`marastore_app/`) that displays the web application in a WebView. To use:

1. Open the project in Android Studio
2. Update the `liveUrl` in `MainActivity.java` with your deployed URL
3. Build and install on Android device

## API Endpoints

### Payment Integration
- **Initiate Transaction**: `POST /checkout.marasoftpay.com/initiate_transaction`
- **Verify Transaction**: `POST /checkout.marasoftpay.com/verify_transaction`

### Required Parameters
```json
{
  "public_key": "MSFT_live_S4X0Q0AQOVGR0AAX3I55BKLOUFZM6R0",
  "request_type": "live",
  "merchant_tx_ref": "unique_reference",
  "redirect_url": "success_page_url",
  "name": "customer_name",
  "email_address": "customer_email",
  "phone_number": "customer_phone",
  "amount": "amount_in_kobo",
  "currency": "NGN",
  "description": "transaction_description"
}
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Security Features

- Password hashing with `password_hash()`
- Input sanitization
- SQL injection prevention with prepared statements
- XSS protection
- CSRF protection (session-based)

## Performance Optimizations

- Lazy loading for product images
- CSS Grid for responsive layouts
- Minimal JavaScript dependencies
- Optimized CSS with CSS variables
- Efficient DOM manipulation

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Ensure PHP has write permissions to the `config/` directory
   - Check PHP SQLite extension is enabled

2. **Payment Integration Issues**
   - Verify Marasoft Pay API key is correct
   - Check network connectivity to payment gateway
   - Ensure proper redirect URLs are configured

3. **Styling Issues**
   - Clear browser cache
   - Check CSS file paths are correct
   - Verify all CSS files are loading

### Debug Mode

Enable error reporting in PHP files for development:
```php
error_reporting(E_ALL);
ini_set('display_errors', 1);
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for the Marasoft Pay job interview assessment.

## Support

For technical support or questions:
- Email: support@marasoftpay.co
- Documentation: https://developers.marasoftpay.live

## Changelog

### Version 1.0.0 (Current)
- Initial release with gaming product catalog
- Marasoft Pay integration
- Responsive design implementation
- User authentication system
- Shopping cart functionality
- Pagination and sorting features
