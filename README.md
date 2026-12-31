Birthday-Wish
A simple birthday-wish website that can be hosted for free using GitHub Pages.
Run the project locally
Make sure Node.js and npm are installed.
npm install
npm run dev
Open the local URL shown in your terminal (usually http://localhost:5173).
Deploy to GitHub Pages
1. Create a GitHub repository
1. Sign in to GitHub.
2. Create a new public repository.
3. Name it Birthday-Wish (or use your preferred repository name).
4. Do not initialize it with a README, .gitignore, or license if you are pushing an existing local project.
2. Push your project to GitHub
Open a terminal in the project folder and run:
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
Replace USERNAME with your GitHub username and REPOSITORY with your repository name.

If Git is already initialized and the remote is configured, you do not need to repeat those setup commands. Just commit and push your changes:
git add .
git commit -m "Update birthday wish"
git push
3. Configure GitHub Pages
1. Open your repository on GitHub.
2. Go to Settings → Pages.
3. Under Build and deployment, set the source to GitHub Actions.
4. Open the Actions tab and check the deployment workflow.
5. If the workflow has not started, run or re-run it.
6. Wait for the workflow to complete successfully.
If the project does not already contain a GitHub Actions workflow for deploying a Vite site, add one before expecting GitHub Pages to publish the project.

4. Open the published website
Your website URL will usually be:
https://USERNAME.github.io/REPOSITORY/
Replace the placeholders with your GitHub username and repository name.
Add or replace photos
1. Put your photos inside the project's public/ folder.
2. Name them as needed, for example:
public/
├── photo1.jpg
├── photo2.jpg
└── photo3.jpg
3. Reference them in your app using paths such as /photo1.jpg.
4. Commit and push the changes:
git add .
git commit -m "Add birthday photos"
git push
GitHub Actions will deploy the updated project after the push.
Notes
- The repository must be public for the free GitHub Pages option described here.
- For Vite projects, make sure the Vite base setting matches the repository name when deploying to a project URL. For a repository named Birthday-Wish, it is typically:
export default defineConfig({
  base: '/Birthday-Wish/',
});
- If the repository is named USERNAME.github.io, the site is hosted at the root URL and the Vite base is typically /.