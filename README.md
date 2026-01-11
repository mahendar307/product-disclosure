# Hedamo – Frontend Interface Demo

This repository contains a frontend interface built for the **Hedamo Frontend UI Assignment**. The project emphasizes thoughtful UI design, precise interaction patterns, and faithful representation of Hedamo as a **producer-disclosure platform**, not a verification system.

---

## Project Summary

The application showcases a **product disclosure browsing experience** where users can explore products and review information declared directly by producers. The interface is intentionally designed to communicate transparency without implying endorsement, validation, or approval.

All product data shown is **producer-reported**, and the UI consistently reinforces that Hedamo does not assess the accuracy or quality of those disclosures.

---

## Functionality Highlights

### Product Listing

* Text-based search across product names
* Filtering by category and disclosure workflow status
* Sorting by alphabetical order or most recent update
* Clean card-based layout with subtle hover feedback

### Product Details

* Disclosure overview including:

  * Declaring producer
  * Declaration date
  * Number of attached evidence items
* Disclosure version history with multiple historical entries
* Prominent disclaimer clarifying the non-verifying nature of the system

### UI States & Accessibility

* Skeleton loaders to indicate data loading
* Informative empty states when no results are found
* Clear hover and focus indicators
* Keyboard-friendly navigation for interactive elements

---

## Disclosure-First Design Approach

This interface follows Hedamo’s core principle of **disclosure over verification**:

* Information is displayed exactly as submitted by producers
* No language suggests certification, approval, or confirmation
* Status labels (Draft, Submitted, Published) indicate workflow progression only

A clear disclaimer is always visible within the product detail view to set proper expectations.

---

## Technology Used

* **React** with **Vite**
* **Vanilla CSS** for styling (no component libraries)
* Static mock data (no backend services)

The absence of UI frameworks is intentional, allowing the focus to remain on layout discipline, spacing, typography, and interaction polish.

---

## Directory Structure

```
src/
 ├─ layout/
 │   ├─ Layout.css
 │   ├─ Sidebar.jsx
 │   └─ Header.jsx
 ├─ components/
 │   ├─ ProductList/
 │   ├─ ProductDetail/
 │   └─ UI/
 ├─ data/
 │   └─ mockProducts.js
 ├─ styles/
 │   ├─ base.css
 │   ├─ variables.css
 │   └─ layout.css
 ├─ App.jsx
 └─ main.jsx
```

---

## Local Setup Instructions

### Requirements

* Node.js (v18+ recommended)
* npm

### Installation & Run

```bash
npm install
npm run dev
```

Once started, the app will be accessible at the local URL printed in the terminal (commonly `http://localhost:5173`).

---

## Implementation Notes

* Product data is fully mocked
* No authentication, server logic, or persistence layer is included
* Loading states are simulated for UX demonstration
* Design choices prioritize restraint, clarity, and institutional tone

---

## Final Note

This project represents the **Frontend UI portion** of the Hedamo assignment and focuses on translating system boundaries and disclosure principles into a refined, production-quality interface.

---
