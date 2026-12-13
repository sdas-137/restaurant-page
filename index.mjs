/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ var __webpack_modules__ = ({

/***/ "./src/images/cheesecake.jpg"
/*!***********************************!*\
  !*** ./src/images/cheesecake.jpg ***!
  \***********************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "fa02bfed29f25b8a8eae.jpg";

/***/ },

/***/ "./src/images/garlic-bread.jpg"
/*!*************************************!*\
  !*** ./src/images/garlic-bread.jpg ***!
  \*************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "bef33957cef3062a7d8c.jpg";

/***/ },

/***/ "./src/images/orange-juice.jpg"
/*!*************************************!*\
  !*** ./src/images/orange-juice.jpg ***!
  \*************************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "5cc1a403ba025d3b7fee.jpg";

/***/ },

/***/ "./src/images/steak.jpg"
/*!******************************!*\
  !*** ./src/images/steak.jpg ***!
  \******************************/
(module, __unused_webpack_exports, __webpack_require__) {

module.exports = __webpack_require__.p + "e84da0585ed295e94260.jpg";

/***/ },

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => {\n\n    const content = document.querySelector(\"#content\");\n\n    // Heading\n    const heading = document.createElement(\"h1\");\n    heading.classList.add(\"heading\");\n    heading.textContent = \"Contact\";\n\n    // Function to create and insert card for contact information\n    function createCard(name, phone, email, website) {\n\n        // Create card\n        const card = document.createElement(\"div\");\n        card.classList.add(\"contact-card\");\n\n        // Create name\n        const contactName = document.createElement(\"h2\");\n        contactName.classList.add(\"contact-card-name\");\n        contactName.textContent = name;\n\n        // Create phone\n        const contactPhone = document.createElement(\"p\");\n        contactPhone.classList.add(\"contact-card-phone\");\n        contactPhone.textContent = `Phone: ${phone}`;\n\n        // Create email\n        const contactEmail = document.createElement(\"p\");\n        contactEmail.classList.add(\"contact-card-email\");\n        contactEmail.textContent = `Email: ${email}`;\n\n        // Create website\n        const contactWebsite = document.createElement(\"a\");\n        contactWebsite.classList.add(\"contact-card-website\");\n        contactWebsite.textContent = `Website`;\n        contactWebsite.href = website;\n        contactWebsite.target = \"_blank\";\n        contactWebsite.rel = \"noreferrer\";\n\n        card.append(contactName, contactPhone, contactEmail, contactWebsite);\n        content.appendChild(card);\n\n    }\n\n    content.appendChild(heading);\n\n    createCard(\"Owner\", \"555-555-555\", \"owner@email.com\", \"https://www.google.com\");\n    createCard(\"Chef\", \"555-555-555\", \"chef@email.com\", \"https://www.google.com\");\n    createCard(\"Server\", \"555-555-555\", \"server@email.com\", \"https://www.google.com\");\n\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29udGFjdC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQUEsaUVBQWU7O0FBRWY7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EsNkNBQTZDLE1BQU07O0FBRW5EO0FBQ0E7QUFDQTtBQUNBLDZDQUE2QyxNQUFNOztBQUVuRDtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBOztBQUVBOztBQUVBOztBQUVBO0FBQ0E7QUFDQTs7QUFFQSxDQUFDO0FBQUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvY29udGFjdC5qcz9jODAzIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBkZWZhdWx0ICgpID0+IHtcblxuICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG5cbiAgICAvLyBIZWFkaW5nXG4gICAgY29uc3QgaGVhZGluZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgICBoZWFkaW5nLmNsYXNzTGlzdC5hZGQoXCJoZWFkaW5nXCIpO1xuICAgIGhlYWRpbmcudGV4dENvbnRlbnQgPSBcIkNvbnRhY3RcIjtcblxuICAgIC8vIEZ1bmN0aW9uIHRvIGNyZWF0ZSBhbmQgaW5zZXJ0IGNhcmQgZm9yIGNvbnRhY3QgaW5mb3JtYXRpb25cbiAgICBmdW5jdGlvbiBjcmVhdGVDYXJkKG5hbWUsIHBob25lLCBlbWFpbCwgd2Vic2l0ZSkge1xuXG4gICAgICAgIC8vIENyZWF0ZSBjYXJkXG4gICAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICBjYXJkLmNsYXNzTGlzdC5hZGQoXCJjb250YWN0LWNhcmRcIik7XG5cbiAgICAgICAgLy8gQ3JlYXRlIG5hbWVcbiAgICAgICAgY29uc3QgY29udGFjdE5hbWUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDJcIik7XG4gICAgICAgIGNvbnRhY3ROYW1lLmNsYXNzTGlzdC5hZGQoXCJjb250YWN0LWNhcmQtbmFtZVwiKTtcbiAgICAgICAgY29udGFjdE5hbWUudGV4dENvbnRlbnQgPSBuYW1lO1xuXG4gICAgICAgIC8vIENyZWF0ZSBwaG9uZVxuICAgICAgICBjb25zdCBjb250YWN0UGhvbmUgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICAgICAgY29udGFjdFBob25lLmNsYXNzTGlzdC5hZGQoXCJjb250YWN0LWNhcmQtcGhvbmVcIik7XG4gICAgICAgIGNvbnRhY3RQaG9uZS50ZXh0Q29udGVudCA9IGBQaG9uZTogJHtwaG9uZX1gO1xuXG4gICAgICAgIC8vIENyZWF0ZSBlbWFpbFxuICAgICAgICBjb25zdCBjb250YWN0RW1haWwgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICAgICAgY29udGFjdEVtYWlsLmNsYXNzTGlzdC5hZGQoXCJjb250YWN0LWNhcmQtZW1haWxcIik7XG4gICAgICAgIGNvbnRhY3RFbWFpbC50ZXh0Q29udGVudCA9IGBFbWFpbDogJHtlbWFpbH1gO1xuXG4gICAgICAgIC8vIENyZWF0ZSB3ZWJzaXRlXG4gICAgICAgIGNvbnN0IGNvbnRhY3RXZWJzaXRlID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImFcIik7XG4gICAgICAgIGNvbnRhY3RXZWJzaXRlLmNsYXNzTGlzdC5hZGQoXCJjb250YWN0LWNhcmQtd2Vic2l0ZVwiKTtcbiAgICAgICAgY29udGFjdFdlYnNpdGUudGV4dENvbnRlbnQgPSBgV2Vic2l0ZWA7XG4gICAgICAgIGNvbnRhY3RXZWJzaXRlLmhyZWYgPSB3ZWJzaXRlO1xuICAgICAgICBjb250YWN0V2Vic2l0ZS50YXJnZXQgPSBcIl9ibGFua1wiO1xuICAgICAgICBjb250YWN0V2Vic2l0ZS5yZWwgPSBcIm5vcmVmZXJyZXJcIjtcblxuICAgICAgICBjYXJkLmFwcGVuZChjb250YWN0TmFtZSwgY29udGFjdFBob25lLCBjb250YWN0RW1haWwsIGNvbnRhY3RXZWJzaXRlKTtcbiAgICAgICAgY29udGVudC5hcHBlbmRDaGlsZChjYXJkKTtcblxuICAgIH1cblxuICAgIGNvbnRlbnQuYXBwZW5kQ2hpbGQoaGVhZGluZyk7XG5cbiAgICBjcmVhdGVDYXJkKFwiT3duZXJcIiwgXCI1NTUtNTU1LTU1NVwiLCBcIm93bmVyQGVtYWlsLmNvbVwiLCBcImh0dHBzOi8vd3d3Lmdvb2dsZS5jb21cIik7XG4gICAgY3JlYXRlQ2FyZChcIkNoZWZcIiwgXCI1NTUtNTU1LTU1NVwiLCBcImNoZWZAZW1haWwuY29tXCIsIFwiaHR0cHM6Ly93d3cuZ29vZ2xlLmNvbVwiKTtcbiAgICBjcmVhdGVDYXJkKFwiU2VydmVyXCIsIFwiNTU1LTU1NS01NTVcIiwgXCJzZXJ2ZXJAZW1haWwuY29tXCIsIFwiaHR0cHM6Ly93d3cuZ29vZ2xlLmNvbVwiKTtcblxufTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/contact.js\n\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _images_steak_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/steak.jpg */ \"./src/images/steak.jpg\");\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => {\n\n    const content = document.querySelector(\"#content\");\n\n    // Create heading\n    const heading = document.createElement(\"h1\");\n    heading.classList.add(\"heading\");\n    heading.textContent = \"Welcome to my Restaurant\";\n\n    // Create image\n    const steakImage = new Image();\n    steakImage.classList.add(\"main-image\");\n    steakImage.src = _images_steak_jpg__WEBPACK_IMPORTED_MODULE_0__;\n\n    // Create description paragraph\n    const description = document.createElement(\"p\");\n    description.classList.add(\"main-description\");\n    description.textContent = \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.\";\n\n    content.append(heading, steakImage, description);\n\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaG9tZS5qcyIsIm1hcHBpbmdzIjoiOzs7OztBQUErQzs7QUFFL0MsaUVBQWU7O0FBRWY7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0EscUJBQXFCLDhDQUFhOztBQUVsQztBQUNBO0FBQ0E7QUFDQTs7QUFFQTs7QUFFQSxDQUFDO0FBQUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvaG9tZS5qcz9lY2UyIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBzdGVha0ltYWdlVVJMIGZyb20gXCIuL2ltYWdlcy9zdGVhay5qcGdcIjtcblxuZXhwb3J0IGRlZmF1bHQgKCkgPT4ge1xuXG4gICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcblxuICAgIC8vIENyZWF0ZSBoZWFkaW5nXG4gICAgY29uc3QgaGVhZGluZyA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJoMVwiKTtcbiAgICBoZWFkaW5nLmNsYXNzTGlzdC5hZGQoXCJoZWFkaW5nXCIpO1xuICAgIGhlYWRpbmcudGV4dENvbnRlbnQgPSBcIldlbGNvbWUgdG8gbXkgUmVzdGF1cmFudFwiO1xuXG4gICAgLy8gQ3JlYXRlIGltYWdlXG4gICAgY29uc3Qgc3RlYWtJbWFnZSA9IG5ldyBJbWFnZSgpO1xuICAgIHN0ZWFrSW1hZ2UuY2xhc3NMaXN0LmFkZChcIm1haW4taW1hZ2VcIik7XG4gICAgc3RlYWtJbWFnZS5zcmMgPSBzdGVha0ltYWdlVVJMO1xuXG4gICAgLy8gQ3JlYXRlIGRlc2NyaXB0aW9uIHBhcmFncmFwaFxuICAgIGNvbnN0IGRlc2NyaXB0aW9uID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcInBcIik7XG4gICAgZGVzY3JpcHRpb24uY2xhc3NMaXN0LmFkZChcIm1haW4tZGVzY3JpcHRpb25cIik7XG4gICAgZGVzY3JpcHRpb24udGV4dENvbnRlbnQgPSBcIkxvcmVtIGlwc3VtIGRvbG9yIHNpdCBhbWV0IGNvbnNlY3RldHVyIGFkaXBpc2ljaW5nIGVsaXQuIEV4Y2VwdHVyaSBhZGlwaXNjaSB0ZW1wb3JpYnVzIG9tbmlzIGFyY2hpdGVjdG8gYXNzdW1lbmRhIGFzcGVyaW9yZXMgZGlnbmlzc2ltb3MgYmxhbmRpdGlpcyB2ZWxpdCBzZXF1aSBvZmZpY2lpcy4gQWxpYXMgcXVpZGVtIGRpY3RhIGFsaXF1YW0gbmloaWwgdmVyaXRhdGlzIGZ1Z2l0IGxhYm9yaW9zYW0gbmFtIGFuaW1pLlwiO1xuXG4gICAgY29udGVudC5hcHBlbmQoaGVhZGluZywgc3RlYWtJbWFnZSwgZGVzY3JpcHRpb24pO1xuXG59OyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/home.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _menu_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./menu.js */ \"./src/menu.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n\n\n\n\n\n\n\n// Function to clear content on clicking navigation buttons\nfunction clearContent() {\n    const content = document.querySelector(\"#content\");\n    content.replaceChildren();\n}\n\n// Add button functionality\nconst buttons = document.querySelectorAll(\"button\");\nbuttons.forEach(button => {\n\n    button.addEventListener(\"click\", clearContent);\n\n    switch (button.id) {\n\n        case \"home\":\n            button.addEventListener(\"click\", _home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"]);\n            break;\n\n        case \"menu\":\n            button.addEventListener(\"click\", _menu_js__WEBPACK_IMPORTED_MODULE_1__[\"default\"]);\n            break;\n        \n        case \"contact\":\n            button.addEventListener(\"click\", _contact_js__WEBPACK_IMPORTED_MODULE_2__[\"default\"]);\n            break;\n\n    }\n\n});\n\n// Initial load page\n(0,_home_js__WEBPACK_IMPORTED_MODULE_0__[\"default\"])();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFpQztBQUNDOztBQUVEO0FBQ0E7QUFDTzs7QUFFeEM7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7O0FBRUE7O0FBRUE7QUFDQSw2Q0FBNkMsZ0RBQVE7QUFDckQ7O0FBRUE7QUFDQSw2Q0FBNkMsZ0RBQVE7QUFDckQ7QUFDQTtBQUNBO0FBQ0EsNkNBQTZDLG1EQUFXO0FBQ3hEOztBQUVBOztBQUVBLENBQUM7O0FBRUQ7QUFDQSxvREFBUSIsInNvdXJjZXMiOlsid2VicGFjazovL3Jlc3RhdXJhbnQtcGFnZS8uL3NyYy9pbmRleC5qcz80ZDZjIl0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBcIi4vc3R5bGVzaGVldHMvcmVzZXQuY3NzXCI7XG5pbXBvcnQgXCIuL3N0eWxlc2hlZXRzL3N0eWxlcy5jc3NcIjtcblxuaW1wb3J0IGxvYWRIb21lIGZyb20gXCIuL2hvbWUuanNcIjtcbmltcG9ydCBsb2FkTWVudSBmcm9tIFwiLi9tZW51LmpzXCI7XG5pbXBvcnQgbG9hZENvbnRhY3QgIGZyb20gXCIuL2NvbnRhY3QuanNcIjtcblxuLy8gRnVuY3Rpb24gdG8gY2xlYXIgY29udGVudCBvbiBjbGlja2luZyBuYXZpZ2F0aW9uIGJ1dHRvbnNcbmZ1bmN0aW9uIGNsZWFyQ29udGVudCgpIHtcbiAgICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNjb250ZW50XCIpO1xuICAgIGNvbnRlbnQucmVwbGFjZUNoaWxkcmVuKCk7XG59XG5cbi8vIEFkZCBidXR0b24gZnVuY3Rpb25hbGl0eVxuY29uc3QgYnV0dG9ucyA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3JBbGwoXCJidXR0b25cIik7XG5idXR0b25zLmZvckVhY2goYnV0dG9uID0+IHtcblxuICAgIGJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgY2xlYXJDb250ZW50KTtcblxuICAgIHN3aXRjaCAoYnV0dG9uLmlkKSB7XG5cbiAgICAgICAgY2FzZSBcImhvbWVcIjpcbiAgICAgICAgICAgIGJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgbG9hZEhvbWUpO1xuICAgICAgICAgICAgYnJlYWs7XG5cbiAgICAgICAgY2FzZSBcIm1lbnVcIjpcbiAgICAgICAgICAgIGJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgbG9hZE1lbnUpO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIFxuICAgICAgICBjYXNlIFwiY29udGFjdFwiOlxuICAgICAgICAgICAgYnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBsb2FkQ29udGFjdCk7XG4gICAgICAgICAgICBicmVhaztcblxuICAgIH1cblxufSk7XG5cbi8vIEluaXRpYWwgbG9hZCBwYWdlXG5sb2FkSG9tZSgpOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/menu.js"
/*!*********************!*\
  !*** ./src/menu.js ***!
  \*********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _images_garlic_bread_jpg__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./images/garlic-bread.jpg */ \"./src/images/garlic-bread.jpg\");\n/* harmony import */ var _images_steak_jpg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./images/steak.jpg */ \"./src/images/steak.jpg\");\n/* harmony import */ var _images_cheesecake_jpg__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./images/cheesecake.jpg */ \"./src/images/cheesecake.jpg\");\n/* harmony import */ var _images_orange_juice_jpg__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./images/orange-juice.jpg */ \"./src/images/orange-juice.jpg\");\n\n\n\n\n\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (() => {\n\n    const content = document.querySelector(\"#content\");\n\n    // Create menu heading\n    const heading = document.createElement(\"h1\");\n    heading.classList.add(\"heading\");\n    heading.textContent = \"Menu\";\n\n    // Function to create and insert card for menu item\n    function createCard(itemName, imageURL, price, description) {\n\n        // Create card\n        const card = document.createElement(\"div\");\n        card.classList.add(\"menu-card\");\n\n        // Create heading\n        const cardHeading = document.createElement(\"h2\");\n        cardHeading.classList.add(\"menu-card-heading\");\n        cardHeading.textContent = itemName;\n\n        // Create image\n        const cardImage = new Image();\n        cardImage.classList.add(\"menu-card-image\");\n        cardImage.src = imageURL;\n\n        // Create price tag\n        const cardPrice = document.createElement(\"p\");\n        cardPrice.classList.add(\"menu-card-price\");\n        cardPrice.textContent = `$${price}`;\n\n        // Create item description\n        const cardDescription = document.createElement(\"p\");\n        cardDescription.classList.add(\"menu-card-description\");\n        cardDescription.textContent = description;\n\n        card.append(cardHeading, cardImage, cardPrice, cardDescription);\n        content.appendChild(card);\n\n    }\n\n    content.appendChild(heading);\n\n    createCard(\"Garlic Bread\", _images_garlic_bread_jpg__WEBPACK_IMPORTED_MODULE_0__, 4, \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.\");\n    createCard(\"Steak\", _images_steak_jpg__WEBPACK_IMPORTED_MODULE_1__, 8, \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.\");\n    createCard(\"Cheesecake\", _images_cheesecake_jpg__WEBPACK_IMPORTED_MODULE_2__, 6, \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.\");\n    createCard(\"Orange Juice\", _images_orange_juice_jpg__WEBPACK_IMPORTED_MODULE_3__, 2, \"Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi adipisci temporibus omnis architecto assumenda asperiores dignissimos blanditiis velit sequi officiis. Alias quidem dicta aliquam nihil veritatis fugit laboriosam nam animi.\");\n\n});\n__webpack_require__.dn(__WEBPACK_DEFAULT_EXPORT__);//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvbWVudS5qcyIsIm1hcHBpbmdzIjoiOzs7Ozs7OztBQUE0RDtBQUNiO0FBQ1U7QUFDRzs7QUFFNUQsaUVBQWU7O0FBRWY7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTs7QUFFQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7O0FBRUE7QUFDQTtBQUNBO0FBQ0Esb0NBQW9DLE1BQU07O0FBRTFDO0FBQ0E7QUFDQTtBQUNBOztBQUVBO0FBQ0E7O0FBRUE7O0FBRUE7O0FBRUEsK0JBQStCLHFEQUFtQjtBQUNsRCx3QkFBd0IsOENBQWE7QUFDckMsNkJBQTZCLG1EQUFrQjtBQUMvQywrQkFBK0IscURBQW1COztBQUVsRCxDQUFDO0FBQUEiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly9yZXN0YXVyYW50LXBhZ2UvLi9zcmMvbWVudS5qcz83N2U3Il0sInNvdXJjZXNDb250ZW50IjpbImltcG9ydCBnYXJsaWNCcmVhZEltYWdlVVJMIGZyb20gXCIuL2ltYWdlcy9nYXJsaWMtYnJlYWQuanBnXCI7XG5pbXBvcnQgc3RlYWtJbWFnZVVSTCBmcm9tIFwiLi9pbWFnZXMvc3RlYWsuanBnXCI7XG5pbXBvcnQgY2hlZXNlY2FrZUltYWdlVVJMIGZyb20gXCIuL2ltYWdlcy9jaGVlc2VjYWtlLmpwZ1wiO1xuaW1wb3J0IG9yYW5nZUp1aWNlSW1hZ2VVUkwgZnJvbSBcIi4vaW1hZ2VzL29yYW5nZS1qdWljZS5qcGdcIjtcblxuZXhwb3J0IGRlZmF1bHQgKCkgPT4ge1xuXG4gICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcblxuICAgIC8vIENyZWF0ZSBtZW51IGhlYWRpbmdcbiAgICBjb25zdCBoZWFkaW5nID0gZG9jdW1lbnQuY3JlYXRlRWxlbWVudChcImgxXCIpO1xuICAgIGhlYWRpbmcuY2xhc3NMaXN0LmFkZChcImhlYWRpbmdcIik7XG4gICAgaGVhZGluZy50ZXh0Q29udGVudCA9IFwiTWVudVwiO1xuXG4gICAgLy8gRnVuY3Rpb24gdG8gY3JlYXRlIGFuZCBpbnNlcnQgY2FyZCBmb3IgbWVudSBpdGVtXG4gICAgZnVuY3Rpb24gY3JlYXRlQ2FyZChpdGVtTmFtZSwgaW1hZ2VVUkwsIHByaWNlLCBkZXNjcmlwdGlvbikge1xuXG4gICAgICAgIC8vIENyZWF0ZSBjYXJkXG4gICAgICAgIGNvbnN0IGNhcmQgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiZGl2XCIpO1xuICAgICAgICBjYXJkLmNsYXNzTGlzdC5hZGQoXCJtZW51LWNhcmRcIik7XG5cbiAgICAgICAgLy8gQ3JlYXRlIGhlYWRpbmdcbiAgICAgICAgY29uc3QgY2FyZEhlYWRpbmcgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwiaDJcIik7XG4gICAgICAgIGNhcmRIZWFkaW5nLmNsYXNzTGlzdC5hZGQoXCJtZW51LWNhcmQtaGVhZGluZ1wiKTtcbiAgICAgICAgY2FyZEhlYWRpbmcudGV4dENvbnRlbnQgPSBpdGVtTmFtZTtcblxuICAgICAgICAvLyBDcmVhdGUgaW1hZ2VcbiAgICAgICAgY29uc3QgY2FyZEltYWdlID0gbmV3IEltYWdlKCk7XG4gICAgICAgIGNhcmRJbWFnZS5jbGFzc0xpc3QuYWRkKFwibWVudS1jYXJkLWltYWdlXCIpO1xuICAgICAgICBjYXJkSW1hZ2Uuc3JjID0gaW1hZ2VVUkw7XG5cbiAgICAgICAgLy8gQ3JlYXRlIHByaWNlIHRhZ1xuICAgICAgICBjb25zdCBjYXJkUHJpY2UgPSBkb2N1bWVudC5jcmVhdGVFbGVtZW50KFwicFwiKTtcbiAgICAgICAgY2FyZFByaWNlLmNsYXNzTGlzdC5hZGQoXCJtZW51LWNhcmQtcHJpY2VcIik7XG4gICAgICAgIGNhcmRQcmljZS50ZXh0Q29udGVudCA9IGAkJHtwcmljZX1gO1xuXG4gICAgICAgIC8vIENyZWF0ZSBpdGVtIGRlc2NyaXB0aW9uXG4gICAgICAgIGNvbnN0IGNhcmREZXNjcmlwdGlvbiA9IGRvY3VtZW50LmNyZWF0ZUVsZW1lbnQoXCJwXCIpO1xuICAgICAgICBjYXJkRGVzY3JpcHRpb24uY2xhc3NMaXN0LmFkZChcIm1lbnUtY2FyZC1kZXNjcmlwdGlvblwiKTtcbiAgICAgICAgY2FyZERlc2NyaXB0aW9uLnRleHRDb250ZW50ID0gZGVzY3JpcHRpb247XG5cbiAgICAgICAgY2FyZC5hcHBlbmQoY2FyZEhlYWRpbmcsIGNhcmRJbWFnZSwgY2FyZFByaWNlLCBjYXJkRGVzY3JpcHRpb24pO1xuICAgICAgICBjb250ZW50LmFwcGVuZENoaWxkKGNhcmQpO1xuXG4gICAgfVxuXG4gICAgY29udGVudC5hcHBlbmRDaGlsZChoZWFkaW5nKTtcblxuICAgIGNyZWF0ZUNhcmQoXCJHYXJsaWMgQnJlYWRcIiwgZ2FybGljQnJlYWRJbWFnZVVSTCwgNCwgXCJMb3JlbSBpcHN1bSBkb2xvciBzaXQgYW1ldCBjb25zZWN0ZXR1ciBhZGlwaXNpY2luZyBlbGl0LiBFeGNlcHR1cmkgYWRpcGlzY2kgdGVtcG9yaWJ1cyBvbW5pcyBhcmNoaXRlY3RvIGFzc3VtZW5kYSBhc3BlcmlvcmVzIGRpZ25pc3NpbW9zIGJsYW5kaXRpaXMgdmVsaXQgc2VxdWkgb2ZmaWNpaXMuIEFsaWFzIHF1aWRlbSBkaWN0YSBhbGlxdWFtIG5paGlsIHZlcml0YXRpcyBmdWdpdCBsYWJvcmlvc2FtIG5hbSBhbmltaS5cIik7XG4gICAgY3JlYXRlQ2FyZChcIlN0ZWFrXCIsIHN0ZWFrSW1hZ2VVUkwsIDgsIFwiTG9yZW0gaXBzdW0gZG9sb3Igc2l0IGFtZXQgY29uc2VjdGV0dXIgYWRpcGlzaWNpbmcgZWxpdC4gRXhjZXB0dXJpIGFkaXBpc2NpIHRlbXBvcmlidXMgb21uaXMgYXJjaGl0ZWN0byBhc3N1bWVuZGEgYXNwZXJpb3JlcyBkaWduaXNzaW1vcyBibGFuZGl0aWlzIHZlbGl0IHNlcXVpIG9mZmljaWlzLiBBbGlhcyBxdWlkZW0gZGljdGEgYWxpcXVhbSBuaWhpbCB2ZXJpdGF0aXMgZnVnaXQgbGFib3Jpb3NhbSBuYW0gYW5pbWkuXCIpO1xuICAgIGNyZWF0ZUNhcmQoXCJDaGVlc2VjYWtlXCIsIGNoZWVzZWNha2VJbWFnZVVSTCwgNiwgXCJMb3JlbSBpcHN1bSBkb2xvciBzaXQgYW1ldCBjb25zZWN0ZXR1ciBhZGlwaXNpY2luZyBlbGl0LiBFeGNlcHR1cmkgYWRpcGlzY2kgdGVtcG9yaWJ1cyBvbW5pcyBhcmNoaXRlY3RvIGFzc3VtZW5kYSBhc3BlcmlvcmVzIGRpZ25pc3NpbW9zIGJsYW5kaXRpaXMgdmVsaXQgc2VxdWkgb2ZmaWNpaXMuIEFsaWFzIHF1aWRlbSBkaWN0YSBhbGlxdWFtIG5paGlsIHZlcml0YXRpcyBmdWdpdCBsYWJvcmlvc2FtIG5hbSBhbmltaS5cIik7XG4gICAgY3JlYXRlQ2FyZChcIk9yYW5nZSBKdWljZVwiLCBvcmFuZ2VKdWljZUltYWdlVVJMLCAyLCBcIkxvcmVtIGlwc3VtIGRvbG9yIHNpdCBhbWV0IGNvbnNlY3RldHVyIGFkaXBpc2ljaW5nIGVsaXQuIEV4Y2VwdHVyaSBhZGlwaXNjaSB0ZW1wb3JpYnVzIG9tbmlzIGFyY2hpdGVjdG8gYXNzdW1lbmRhIGFzcGVyaW9yZXMgZGlnbmlzc2ltb3MgYmxhbmRpdGlpcyB2ZWxpdCBzZXF1aSBvZmZpY2lpcy4gQWxpYXMgcXVpZGVtIGRpY3RhIGFsaXF1YW0gbmloaWwgdmVyaXRhdGlzIGZ1Z2l0IGxhYm9yaW9zYW0gbmFtIGFuaW1pLlwiKTtcblxufTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/menu.js\n\n}");

/***/ }

/******/ });
/************************************************************************/
/******/ // The module cache
/******/ const __webpack_module_cache__ = {};
/******/ 
/******/ // The require function
/******/ function __webpack_require__(moduleId) {
/******/ 	// Check if module is in cache
/******/ 	const cachedModule = __webpack_module_cache__[moduleId];
/******/ 	if (cachedModule !== undefined) {
/******/ 		return cachedModule.exports;
/******/ 	}
/******/ 	// Create a new module (and put it into the cache)
/******/ 	const module = __webpack_module_cache__[moduleId] = {
/******/ 		// no module.id needed
/******/ 		// no module.loaded needed
/******/ 		exports: {}
/******/ 	};
/******/ 
/******/ 	// Execute the module function
/******/ 	if (!(moduleId in __webpack_modules__)) {
/******/ 		delete __webpack_module_cache__[moduleId];
/******/ 		const e = new Error("Cannot find module '" + moduleId + "'");
/******/ 		e.code = 'MODULE_NOT_FOUND';
/******/ 		throw e;
/******/ 	}
/******/ 	__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 
/******/ 	// Return the exports of the module
/******/ 	return module.exports;
/******/ }
/******/ 
/************************************************************************/
/******/ /* webpack/runtime/define property getters */
/******/ // define getter/value functions for harmony exports
/******/ __webpack_require__.d = (exports, definition) => {
/******/ 	for(var key in definition) {
/******/ 		if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 			Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 		}
/******/ 	}
/******/ };
/******/ 
/******/ /* webpack/runtime/hasOwnProperty shorthand */
/******/ __webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 
/******/ /* webpack/runtime/make namespace object */
/******/ // define __esModule on exports
/******/ __webpack_require__.r = (exports) => {
/******/ 	Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } });
/******/ };
/******/ 
/******/ /* webpack/runtime/set anonymous default export name */
/******/ // set .name for anonymous default exports per ES spec
/******/ // skipped when the property is non-configurable (pre-ES2015 engines),
/******/ // where Object.defineProperty would throw
/******/ __webpack_require__.dn = (x) => {
/******/ 	var descriptor = Object.getOwnPropertyDescriptor(x, "name");
/******/ 	if (!descriptor || (!descriptor.writable && descriptor.configurable)) Object.defineProperty(x, "name", { value: "default", configurable: true });
/******/ };
/******/ 
/******/ /* webpack/runtime/publicPath */
/******/ (() => {
/******/ 	let scriptUrl;
/******/ 	if (typeof import.meta.url === "string") scriptUrl = import.meta.url
/******/ 	// When supporting browsers where an automatic publicPath is not supported you must specify an output.publicPath manually via configuration
/******/ 	// or pass an empty string ("") and set the __webpack_public_path__ variable from your code to use your own logic.
/******/ 	if (!scriptUrl) throw new Error("Automatic publicPath is not supported in this browser");
/******/ 	__webpack_require__.p = scriptUrl.replace(/^blob:|[?#].*$/g, "").replace(/\/[^/]+$/, "/");
/******/ })();
/******/ 
/************************************************************************/
/******/ 
/******/ // startup
/******/ // Load entry module and return exports
/******/ // This entry module can't be inlined because the eval-source-map devtool is used.
/******/ let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 
