# SYPPYN - Taste of Nature

This is the codebase for the SYPPYN premium juice brand website. It is built using React + Vite + Tailwind CSS.

## Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:5173](http://localhost:5173) to view the site.

3.  **Build for Production:**
    ```bash
    npm run build
    ```

## Features

*   **Premium Design:** Utilizes Tailwind CSS for a clean, modern, and luxurious aesthetic.
*   **Responsive:** Fully mobile-responsive layout.
*   **Animations:** Smooth transitions using Framer Motion.
*   **WhatsApp Integration:** Direct ordering via WhatsApp with pre-filled messages.
*   **Product Showcase:** Featured flavours with distinct color themes.

## Customization

*   **Colors & Fonts:** Update `tailwind.config.js` to modify the brand palette.
*   **Images:** Replace the placeholder URLs in `src/App.jsx` with actual product images.
*   **Content:** Text content is currently in `src/App.jsx`. For a production app, consider moving data to a separate file or CMS.

## Troubleshooting

### "PostCSS plugin has moved to a separate package" Error
If you see an error about `tailwindcss` behaving like a PostCSS plugin for v4:
1.  Stop the development server (Ctrl+C).
2.  Clean the installation:
    ```bash
    rm -rf node_modules package-lock.json
    ```
    (On Windows PowerShell: `Remove-Item -Recurse -Force node_modules, package-lock.json`)
3.  Reinstall dependencies:
    ```bash
    npm install
    ```
4.  Restart the server with force usage:
    ```bash
    npm run dev -- --force
    ```

### Styles not updating?
1.  Check `postcss.config.js` exists.
2.  Run `npx tailwindcss -i ./src/index.css -o ./output.css` to verify Tailwind compilation works manually.

## Production Build (Recommended)
If the development server (`npm run dev`) has issues, you can run the production build:
1.  Build the project:
    ```bash
    npm run build
    ```
2.  Preview the build locally:
    ```bash
    npm run preview
    ```
    This serves the optimized site at `http://localhost:4173/` (or similar).

