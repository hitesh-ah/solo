---
description: How to deploy the application to GitHub Pages
---

1. Initialize a Git repository (if you haven't already):
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. Create a repository on GitHub.

3. Link your local repository to the remote GitHub repository:
   ```bash
   git remote add origin https://github.com/<YOUR_USERNAME>/Solo.git
   ```
   *Replace `<YOUR_USERNAME>` with your actual GitHub username.*

4. Deploy the application:
   ```bash
   npm run deploy
   ```
   *This command will build the project and push the `dist` folder to the `gh-pages` branch.*

5. Enable GitHub Pages:
   - Go to your repository settings on GitHub.
   - Navigate to the "Pages" section.
   - Ensure the source is set to the `gh-pages` branch.

6. Visit your site at `https://<YOUR_USERNAME>.github.io/Solo/`.
