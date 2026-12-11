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

## how to start?
1. npm install
2. npm run dev
3. Browser me kholo:https://product-explorer-assignment-project.vercel.app

## Tech
React + Vite + React Router
## Screenshots

![Loading](./Screenshot (41).png)
![Home](./Screenshot (42)e.png)
![Categories](./Screenshot (43).png)
![ShirtsCategory](./Screenshot (44).png)
![SkinCategory](./Screenshot (46).png)
![Cart](./Screenshot (47).png)
![Delivery Detail](./Screenshot (49).png)
![Checkout](./Screenshot (51).png)
