# Delivery App - KaeruBox & RedLine Freight

A comprehensive React-based delivery management application featuring two distinct brands: **KaeruBox** (consumer-focused balikbayan box shipping) and **RedLine Freight** (business logistics platform).

## 🚀 Features

### KaeruBox Features
- **User Authentication** - Login with email, Google, or as guest
- **Interactive Onboarding** - Multi-step onboarding flow
- **Home Dashboard** - Quick actions, promo banners, recent shipments
- **Book Pickup** - Step-by-step pickup booking form
- **Box Sizes & Rates** - Browse shipping options (Sho-box, Chu-box, Dai-box)
- **Find Stations** - Locate nearby shipping stations
- **Track Shipment** - Real-time tracking with timeline visualization
- **Help Center** - FAQ with expandable questions
- **Live Chat Support** - Interactive customer support chat

### RedLine Freight Features
- **Dashboard Overview** - Status cards, metrics, and payment breakdown
- **All Shipments** - Filterable shipment list with search
- **Delivery Request Form** - Comprehensive delivery request creation
- **Ready for Pickup** - View shipments ready for collection
- **Shipment Details** - Detailed tracking information
- **User Profile** - Account management and statistics
- **UI Style Guide** - Complete design system reference

## 🎨 Design System

### KaeruBox
- **Primary Color:** `#ea2a33` (Red)
- **Font:** Plus Jakarta Sans
- **Style:** Friendly, consumer-focused, minimalist Japanese aesthetic

### RedLine Freight
- **Primary Color:** `#ec1313` (Red)
- **Font:** Inter
- **Style:** Professional, data-driven, enterprise-grade

## 📦 Tech Stack

- **React** 18+ - UI library
- **React Router** 6+ - Client-side routing
- **Tailwind CSS** 4+ - Utility-first CSS framework
- **Vite** - Build tool and dev server
- **Material Symbols** - Icon library

## 🛠️ Installation

1. **Navigate to the project directory:**
   ```bash
   cd "delivery-app"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to `http://localhost:5173` (or the port shown in terminal)

## 📂 Project Structure

```
delivery-app/
├── src/
│   ├── pages/
│   │   ├── kaeru/           # KaeruBox pages
│   │   │   ├── Login.jsx
│   │   │   ├── Onboarding.jsx
│   │   │   ├── HomeDashboard.jsx
│   │   │   ├── BookPickup.jsx
│   │   │   ├── BookingConfirmation.jsx
│   │   │   ├── BoxSizesRates.jsx
│   │   │   ├── FindStations.jsx
│   │   │   ├── HelpCenter.jsx
│   │   │   ├── SupportChat.jsx
│   │   │   └── TrackShipment.jsx
│   │   └── redline/         # RedLine Freight pages
│   │       ├── DashboardOverview.jsx
│   │       ├── AllShipments.jsx
│   │       ├── DeliveryRequestForm.jsx
│   │       ├── ReadyForPickup.jsx
│   │       ├── ShipmentDetails.jsx
│   │       ├── UserProfile.jsx
│   │       ├── StatusShipmentsList.jsx
│   │       └── UIStyleGuide.jsx
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── package.json             # Dependencies

```

## 🗺️ Routes

### KaeruBox Routes
- `/kaeru/login` - Login page
- `/kaeru/onboarding` - Onboarding flow
- `/kaeru/home` - Home dashboard
- `/kaeru/book-pickup` - Book pickup form
- `/kaeru/booking-confirmation` - Booking success
- `/kaeru/box-sizes-rates` - Box options and pricing
- `/kaeru/find-stations` - Find shipping stations
- `/kaeru/track-shipment` - Track shipment
- `/kaeru/help-center` - Help & FAQ
- `/kaeru/support-chat` - Live chat support

### RedLine Freight Routes
- `/redline/dashboard` - Main dashboard
- `/redline/all-shipments` - Shipments list
- `/redline/delivery-request` - New delivery request
- `/redline/ready-for-pickup` - Ready shipments
- `/redline/shipment-details/:id` - Shipment details
- `/redline/profile` - User profile
- `/redline/status-list` - Status list view
- `/redline/style-guide` - UI style guide

## 🎯 Key Features Implementation

### Navigation
- React Router DOM for client-side routing
- Programmatic navigation using `useNavigate()`
- Dynamic route parameters for shipment details

### Responsive Design
- Mobile-first approach
- Tailwind CSS utility classes
- Dark mode support
- Material Design icons

### State Management
- React useState and useEffect hooks
- Local component state
- Navigation state preservation

### UI Components
- Reusable form inputs
- Status badges and chips
- Progress indicators
- Timeline visualizations
- Modal dialogs
- Bottom navigation bars

## 🚢 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'primary-kaeru': '#ea2a33',  // KaeruBox primary color
  'primary': '#ec1313',         // RedLine primary color
  'background-light': '#f8f6f6',
  'background-dark': '#221010',
}
```

### Adding New Routes
1. Create a new component in `src/pages/`
2. Import and add route in `src/App.jsx`
3. Add navigation links in relevant components

## 📱 Mobile Optimization

- Touch-friendly interface
- iOS-style shadows and blur effects
- Safe area spacing for notched devices
- Optimized for screens 320px - 480px width
- Smooth transitions and animations

## 🔐 Security Considerations

- Client-side routing (add authentication middleware for production)
- Form validation needed for production
- API integration points prepared
- Environment variable support through Vite

## 🤝 Contributing

This is a demo project showcasing the implementation of design specifications.

## 📄 License

This project is created for demonstration purposes.

## 🙏 Credits

- **Design System:** Based on provided Figma/Stitch designs
- **Icons:** Material Symbols Outlined
- **Fonts:** Plus Jakarta Sans, Inter (via Google Fonts)

---

**Built with ❤️ using React, Tailwind CSS, and Vite**
