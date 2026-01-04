# Inventory Management System

A full-stack web application for managing inventory, built with React and Supabase.

## Features

- ✅ User Authentication (Sign up/Login/Logout)
- ✅ Password Reset (Forgot Password functionality)
- ✅ User Profile Management
- ✅ Product Management (Add, Edit, Delete, Search)
- ✅ Inventory Operations (Update stock, Low stock alerts)
- ✅ Sales & Orders (Record sales, Update stock automatically, Sales history)
- ✅ Protected Dashboard
- ✅ Responsive Design with Modern UI

## UI Features

- Modern glassmorphism design with backdrop blur effects
- Gradient backgrounds and smooth animations
- Responsive layout for mobile and desktop
- Intuitive icons and visual feedback
- Hover effects and transitions
- Color-coded alerts and status indicators

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd inventory-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Supabase**
   - Create a new project at [supabase.com](https://supabase.com)
   - Go to Settings > API to get your project URL and anon key
   - Update `src/supabaseClient.js` with your credentials

4. **Create Database Tables**
   Run the following SQL in your Supabase SQL Editor:

   ```sql
   -- Enable Row Level Security
   ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

   -- Products table
   CREATE TABLE products (
     id SERIAL PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     name TEXT NOT NULL,
     category TEXT,
     price DECIMAL(10,2) NOT NULL,
     quantity INTEGER NOT NULL DEFAULT 0,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Sales table
   CREATE TABLE sales (
     id SERIAL PRIMARY KEY,
     user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
     product_id INTEGER REFERENCES products(id) ON DELETE CASCADE,
     quantity INTEGER NOT NULL,
     total_price DECIMAL(10,2) NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Enable RLS on tables
   ALTER TABLE products ENABLE ROW LEVEL SECURITY;
   ALTER TABLE sales ENABLE ROW LEVEL SECURITY;

   -- Policies for products
   CREATE POLICY "Users can view their own products" ON products
     FOR SELECT USING (auth.uid() = user_id);

   CREATE POLICY "Users can insert their own products" ON products
     FOR INSERT WITH CHECK (auth.uid() = user_id);

   CREATE POLICY "Users can update their own products" ON products
     FOR UPDATE USING (auth.uid() = user_id);

   CREATE POLICY "Users can delete their own products" ON products
     FOR DELETE USING (auth.uid() = user_id);

   -- Policies for sales
   CREATE POLICY "Users can view their own sales" ON sales
     FOR SELECT USING (auth.uid() = user_id);

   CREATE POLICY "Users can insert their own sales" ON sales
     FOR INSERT WITH CHECK (auth.uid() = user_id);
   ```

5. **Run the application**
   ```bash
   npm start
   ```

6. **Build for production**
   ```bash
   npm run build
   ```

## Deployment

- **Vercel**: Connect your GitHub repo and deploy
- **Netlify**: Drag and drop the build folder or connect repo

## Usage

1. Sign up with email/password
2. Login to access the dashboard
3. Add products with name, category, price, quantity
4. Search products by name or category
5. Update stock levels using +/- buttons
6. Record sales to automatically update inventory
7. View low stock alerts and sales history
8. Update profile information

## Submission Ready ✅

This project is now complete and ready for submission:

### What to Submit:
1. **GitHub Repository Link** - Push this code to GitHub
2. **Live Demo URL** - Deploy to Vercel/Netlify and provide the URL
3. **README.md** - This documentation

### All Requirements Met:
- ✅ User Authentication with Supabase
- ✅ Product Management (CRUD + Search)
- ✅ Inventory Operations (Stock updates, Alerts)
- ✅ Sales & Orders (Transaction recording)
- ✅ Modern, Attractive UI
- ✅ Responsive Design
- ✅ Password Reset Functionality
- ✅ Production Build Ready

### Quick Deploy:
1. Create GitHub repository
2. Push code: `git add . && git commit -m "Complete inventory system" && git push`
3. Deploy to Vercel: Connect repo, auto-deploys
4. Or Netlify: Drag `build` folder to deploy

The application is fully functional and production-ready!

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
