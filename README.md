NOIRÉ is a static fashion e-commerce interface built around a focused luxury-brand journey. A visitor can move from the hero section to the featured collection, open a product detail modal, add products to a cart, adjust quantities, review the cart total, browse a visual lookbook, and submit an email through the newsletter form.

This repository is a front-end storefront prototype. It does not currently process real payments, create customer accounts, or connect to an inventory or commerce backend.

Product experience

The storefront includes:

•
A full-screen luxury-fashion hero section.

•
A featured collection with three products: Midnight Jacket, Obsidian Hoodie, and Shadow Boots.

•
Product detail modals with image, name, description, price, and add-to-cart action.

•
A slide-in shopping cart sidebar.

•
Quantity controls for adding or removing product units.

•
Live cart count and total-price updates.

•
Browser persistence for cart contents through localStorage.

•
A brand philosophy section.

•
A four-image lookbook.

•
Newsletter email validation and simulated subscription feedback.

•
Scroll-based navigation styling and smooth section navigation.

•
Responsive behavior for smaller screens.

Main user flow

1.
The visitor enters through the NOIRÉ brand hero and selects Explore Collection.

2.
The visitor opens one of the featured products.

3.
The product modal displays the selected product’s image, description, and price.

4.
The visitor adds the product to the cart.

5.
The cart sidebar opens and displays the item, quantity, and running total.

6.
The visitor can increase or decrease the quantity and close the cart.

7.
The cart state is saved locally so it remains available on the same browser and device.

8.
The visitor can browse the lookbook or submit an email through the newsletter form.

Technical implementation

The project uses a lightweight static front-end stack:

•
HTML5 for the storefront structure, navigation, collection cards, product modal, cart sidebar, newsletter form, lookbook, and footer.

•
CSS3 for the editorial dark theme, responsive layouts, hero image treatment, product grid, modal, cart drawer, hover effects, transitions, and mobile breakpoints.

•
Vanilla JavaScript for smooth scrolling, active navigation state, scroll effects, section reveal animations, product selection, modal content, cart state, quantity changes, local persistence, and newsletter validation.

•
Browser localStorage for preserving the shopping cart on the same browser and device.

•
Unsplash image URLs for the current product and lookbook imagery.

•
Google Fonts for Inter typography.

Interface sections

Hero

The hero establishes the NOIRÉ brand language with the headline “Defined by Shadow,” supporting copy, and a collection CTA.

Featured collection

The collection presents three products as clickable cards. Product data is stored in HTML data attributes, including name, price, image URL, and description.

Product modal

Clicking a product opens a modal populated from the selected card’s data attributes. The modal allows the visitor to review the product and add it to the cart.

Cart sidebar

The cart is rendered from JavaScript state. Users can change quantities, remove an item by reducing its quantity to zero, and see the cart count and total update immediately.

Lookbook and newsletter

The lookbook provides visual brand presentation. The newsletter form validates that the entered value includes an @ character and displays simulated loading and success feedback. It does not currently send data to an email service.

Run locally

This is a static front-end application. No backend, database, package installation, or environment variables are required for the current implementation.

Clone the repository:

Bash


git clone https://github.com/Innocentpreye/fashion-app.git
cd fashion-app



Open index.html directly in a browser, or serve the directory locally:

Bash


python3 -m http.server 8000



Then visit:

Plain Text


http://localhost:8000



The project requires an internet connection for the remote Unsplash images and Google Fonts used by the current interface.

Project structure

Plain Text


fashion-app/
├── index.html    # Storefront markup, product data, modal, cart, and newsletter form
├── script.js     # Navigation, modal, cart state, local storage, and form behavior
└── style.css     # Theme, storefront layout, responsive styles, and animations



Current scope and next production steps

NOIRÉ is currently a client-side commerce prototype. The cart is local to the browser, checkout is a visual button only, and product data is hard-coded in the page. There is no payment processing, inventory management, customer account system, order database, email-service integration, or server-side validation.

A production version would add a product catalog API, inventory checks, a secure checkout provider, order persistence, customer accounts, server-side validation, transactional email, accessibility testing, and analytics. The cart and newsletter flows should also be connected to real services before the project is described as a production e-commerce system.

What this project demonstrates

NOIRÉ demonstrates the front-end product layer of a storefront: brand-led visual direction, product discovery, interactive detail views, cart state management, local persistence, responsive behavior, and a clear path from a polished prototype to a connected commerce application.

For the Upwork portfolio, this project is supporting evidence for e-commerce interface development, product interaction design, responsive front-end work, and client-side state handling. It should remain secondary to the AI app, dashboard, and production-rescue projects.

Author

Built by Innocent Iganran.

