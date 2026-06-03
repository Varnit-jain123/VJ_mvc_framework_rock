# VJ MVC Framework Rock 🎸

A lightweight, purely vanilla JavaScript Model-View-Controller (MVC) framework built from scratch to demonstrate the core principles of reactivity, two-way data binding, and structural DOM manipulation.

---

## 📖 What is this project?

Modern web development relies heavily on frameworks like React, Angular, and Vue to manage the UI automatically when data changes. **VJ MVC Framework** is an educational micro-framework designed to replicate the exact "magic" behind these massive libraries, but in simple, human-readable ES5 JavaScript.

**The Goal:** The developer (Bobby) should only write HTML and business logic. The framework (Amit) takes care of all the complex `document.getElementById`, `addEventListener`, and DOM manipulations automatically.

### Key Features
1. **Two-Way Data Binding:** When the model updates, the screen updates. When the user types in an input box, the model updates automatically.
2. **Dynamic HTML Binding (`vjmvc-bind-to`):** Bind Javascript variables directly to specific HTML attributes (e.g., `disabled`, `checked`, `src`).
3. **Mustache Templating (`{{ ... }}`):** Print Javascript variables directly into your HTML text effortlessly.
4. **Structural Directives (`vjmvc-if`):** Conditionally render entire sections of HTML (like an `ng-if` or `v-if`) based on Javascript logic without touching CSS or `style.display`.
5. **Class Controller Architecture:** Support for binding specific ES6 Classes to the framework to act as dedicated Controllers.

---

## 🌍 Real-Life Framework Comparisons

### 1. Two-Way Binding (`vjmvc-attribute`)
- **Angular:** Equivalent to `[(ngModel)]="name"`
- **Vue.js:** Equivalent to `v-model="name"`
- **Our Framework:** `<input vjmvc-attribute="name" />`

### 2. Structural Rendering (`vjmvc-if`)
- **Angular:** Equivalent to `*ngIf="mode === 'A'"`
- **Vue.js:** Equivalent to `v-if="mode === 'A'"`
- **Our Framework:** `<div vjmvc-if="mode == 'A'"></div>`

### 3. Attribute Binding (`vjmvc-bind-to`)
- **Angular:** Equivalent to `[disabled]="disableBtn"`
- **React:** Equivalent to `<button disabled={disableBtn}>`
- **Our Framework:** `<button vjmvc-attribute="disableBtn" vjmvc-bind-to="disabled">`

### 4. Templating (`{{ }}`)
- Just like React, Angular, and Vue, we parse `{{ property }}` directly from the DOM and maintain a live reactive link to it!

---

## 🚀 How to Use It

Using the framework is incredibly simple. You only need to include the script and follow these conventions.

### Step 1: Include the Framework
```html
<script src="vjmvc.js"></script>
```

### Step 2: Write your HTML with `vjmvc` attributes
```html
<!-- Input bound to 'username' -->
<input type="text" vjmvc-attribute="username" />

<!-- Conditional rendering based on 'isAdmin' -->
<div vjmvc-if="isAdmin == true">
    Welcome Admin! Your username is {{ username }}
</div>
```

### Step 3: Define your Controller / Model
Create a class or an object, and hook it into the framework inside an `initializeModel()` function. The framework automatically looks for this function when the page loads.

```javascript
class MyController {
    constructor() {
        this.model = {
            username: "JohnDoe",
            isAdmin: true
        };
    }
}

// Amit's framework will automatically call this!
function initializeModel() {
    var c = new MyController();
    vjmvc.controller = c;
    vjmvc.model = c.model; 
}
```

That's it! Any time you update `vjmvc.model.username` in your code, the HTML automatically updates. Any time the user types in the text box, the model updates.

---

## 📁 Included Demos

1. **`index.html`**: A basic playground showing off global functions, basic two-way binding, radio buttons, checkboxes, and inline templating.
2. **`customer.html`**: An advanced CRUD (Create, Read, Update, Delete) interface demonstrating how `vjmvc-if` can be used to cleanly navigate between different views (Add, Edit, View, Delete) using a `CustomerManager` class controller. 

Enjoy building lightweight reactive apps!
