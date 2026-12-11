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

![Loading](./Screenshot%20(43).png)
![Home](./Screenshot%20(44).png)
![Categories](./Screenshot%20(46).png)
![ShirtsCategory](./Screenshot%20(47).png)
![SkinCategory](./Screenshot%20(49).png)
![Cart](./Screenshot%20(51).png)
![DeliveryDetail](./Screenshot%20(52).png)
![Checkout](./Screenshot%20(53).png)
