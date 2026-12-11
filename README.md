# Product Explorer App - Assignment 2

Mini e-commerce app jo DummyJSON API se products laati hai.

## Features
- Products API se fetch hote hain, cards me show hote hain
- Loading aur Error states
- Search 500ms debounce ke sath (custom hook `useDebounce`)
- Category filter
- Product Detail Page - `/product/:id` (React Router)
- Cart - Context API + useReducer (Add, Remove, Update Quantity)
- Cart Sidebar + Checkout + Place Order
- Cart localStorage me save hota hai, refresh pe bhi rehta hai

## Folder Structure
src/
  components/ - Navbar, CartSidebar
  hooks/ - useDebounce
  context/ - CartContext
  pages/ - Home, ProductDetail

## Kaise Chalayen?
1. npm install
2. npm run dev
3. Browser me kholo: http://localhost:5173

## Tech
React + Vite + React Router
## Screenshots

![loading](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (41).png)
![Home](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (42).png)
![categories](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (43).png)
![shirtscategory](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (44).png)
![skincategory](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (46).png)
![Cart](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (47).png)
![deliveryDetail](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (49).png)
![Checkout](c:\Users\BM\OneDrive\사진\Screenshots\Screenshot (51).png)