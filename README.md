# Marasoft Store - E-commerce Platform

A complete e-commerce web application built with vanilla HTML/CSS, JavaScript, and PHP.

## Features

- **User Management**: Registration and login system
- **Product Catalog**: Browse and search products
- **Shopping Cart**: Add/remove items with quantity controls
- **Checkout System**: Integrated with MarasoftPay payment gateway
- **Order Management**: View order history and status

## Tech Stack

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Backend**: PHP (Vanilla)
- **Database**: SQLite (local) / MySQL (production)
- **Payment**: MarasoftPay Integration

## Setup Instructions

1. Extract files to web server directory
2. Import database schema from `/config/database.php`
3. Update database credentials in `/config/config.php`
4. Ensure proper file permissions for PHP files

## Payment Integration

Integrated with MarasoftPay using the provided live API key. The system handles:
- Payment initiation
- Transaction verification
- Order status updates
- Success/failure redirects

## File Structure

```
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
│       ├── checkout.js       # Checkout and payment
│       ├── orders.js         # Orders management
│       └── app.js            # Global app management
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
│   ├── initiate_payment.php  # Payment initiation
│   ├── save_order.php        # Order saving
│   └── verify_payment.php    # Payment verification
├── marastore_app/            # Android mobile app
├── index.html                # Main product catalog
├── login.html                # User login page
├── register.html             # User registration page
├── cart.html                 # Shopping cart page
├── checkout.html             # Checkout page
├── orders.html               # Orders page
└── checkout-success.php      # Payment status page
```

## Live Demo

[\[Marasoft Store\]](https://marastore.infinityfreeapp.com/?i=1)

---