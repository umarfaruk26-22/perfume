# Luxury Essence - Elite Haute Parfumerie Website

A premium, responsive, and dynamic perfume introduction website designed with a dark-gold theme, featuring glassmorphism elements, micro-interactions, smooth scrolling animations, and direct Firebase integration (Firestore Database & Hosting-ready).

---

## 📂 Project Structure

```text
/
├── index.html          # Semantic HTML markup, structured sections, preloader & modals
├── style.css           # Premium CSS layout system, responsive design tokens & animations
├── script.js           # Vanilla ES6 module handling filters, search, modal and stats logic
├── firebase.js         # Modular Firebase client SDK initialization & Firestore exports
└── README.md           # Documentation & instructions (this file)
```

---

## 🔥 Firebase Setup & Integration

This project uses client-side Firebase v10 Modular SDKs loaded via CDN. No compilation tools, npm installs, or Node servers are required to run locally.

### Step 1: Create a Firebase Project
1. Open the [Firebase Console](https://console.firebase.google.com/).
2. Click **Add Project** and give it a name (e.g., `luxury-essence`).
3. (Optional) Toggle Google Analytics, then click **Create Project**.

### Step 2: Register a Web Application
1. In the Project Dashboard, click the **Web icon (`</>`)** to register a new web application.
2. Give your app a nickname (e.g., `luxury-essence-web`).
3. (Optional) Check **Also set up Firebase Hosting for this app**.
4. Click **Register App**.
5. Copy the configuration object settings, which will look similar to this:
   ```javascript
   const firebaseConfig = {
     apiKey: "AIzaSy...",
     authDomain: "luxury-essence.firebaseapp.com",
     projectId: "luxury-essence",
     storageBucket: "luxury-essence.appspot.com",
     messagingSenderId: "123456789",
     appId: "1:123456:web:abcd123"
   };
   ```

### Step 3: Insert Config into the Code
1. Open [firebase.js](file:///c:/Users/umarf/OneDrive/Desktop/perfume/firebase.js) in your text editor.
2. Find the placeholder `firebaseConfig` object (around line 18).
3. Replace the placeholder strings with your actual Firebase configuration credentials copied in the previous step.
4. Save the file. The website will automatically connect and load live data!

---

## 🗄️ Firestore Database Schema

The application uses two Firestore collections: `perfumes` (for loading inventory) and `contacts` (for collecting client inquiries).

### 1. Set Up Firestore Database
1. In the Firebase console left menu, click **Build -> Firestore Database**.
2. Click **Create Database**.
3. Choose a location nearest to your audience.
4. Set Rules to **Start in test mode** (allowing write/read for prototyping) or use custom security rules.
5. Click **Create**.

### 2. Add Perfume Data
Add documents to a new collection named **`perfumes`**. You can do this manually in the Firebase console or via a script.

Each document in the `perfumes` collection must have the following fields:

| Field Name | Type | Description | Example Value |
| :--- | :--- | :--- | :--- |
| `name` | `string` | Scent name | `"Oud Impérial"` |
| `brand` | `string` | Maker brand | `"Luxury Essence"` |
| `category` | `string` | Lowercase filter value | `"woody"` *(Options: floral, woody, oriental, fresh, citrus)* |
| `price` | `number` | Numeric value | `245.00` |
| `description`| `string` | Compelling brand copy | `"An opulent blend of dark Cambodian oud..."` |
| `featured` | `boolean`| If true, displays in top section | `true` |
| `image` | `string` | Unsplash URL or hosted asset | `"https://images.unsplash.com/..."` |
| `longevity` | `number` | Score between `1` and `10` | `9` |
| `projection` | `number` | Score between `1` and `10` | `8` |
| `notes` | `map` or `string` | Composed notes pyramid | Object structure containing keys: `top`, `heart`, `base` |

#### Example Notes Map Structure:
```json
{
  "top": "Saffron, Cardamom, Cypress",
  "heart": "Cambodian Oud, Rose, Jasmine",
  "base": "Leather, Tobacco Leaf, Amber, Sandalwood"
}
```

### 3. Contact Submissions
When a visitor completes the Contact form on the website:
- A new record is automatically pushed to a Firestore collection named **`contacts`**.
- It records the user's `name` (string), `email` (string), `subject` (string), `message` (string), and `date` (ISO string timestamp).

---

## 🚀 Deployment to Firebase Hosting

You can deploy the website to Firebase Hosting for premium global content delivery.

### 1. Install Firebase CLI globally (requires Node.js installed once on your development machine)
Open your terminal and run:
```bash
npm install -g firebase-tools
```

### 2. Authenticate
```bash
firebase login
```

### 3. Initialize Firebase in the Project Root Directory
Run this command from `/perfume`:
```bash
firebase init
```
- Select **Hosting: Configure files for Firebase Hosting**.
- Choose **Use an existing project** and select your project.
- For **What do you want to use as your public directory?**, type `.` (since our files `index.html`, etc. are in the root directory). Or, if you prefer to organize them, you can move them into a `public/` directory and enter `public`.
- For **Configure as a single-page app**, type `N`.
- For **Set up automatic builds and deploys with GitHub?**, type `N`.

### 4. Deploy your website
```bash
firebase deploy
```
Once deployment completes, the CLI will output your live URL (e.g. `https://luxury-essence.web.app`).
