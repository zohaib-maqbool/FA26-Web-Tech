TASK 1 - EXPRESS AND EJS SETUP

1. Extract these files directly inside your repository's final folder.
2. From final/, create the public folders if they do not already exist:
   New-Item -ItemType Directory -Force .\public\css, .\public\assets
3. Move the original Assignment 2 stylesheet and image assets:
   Move-Item .\style.css .\public\css\style.css
   Copy-Item .\assets\* .\public\assets\ -Recurse -Force
   (If your assets folder contains nested folders, the command preserves them.)
4. Install packages:
   npm install
5. Start the server:
   npm start
6. Open http://localhost:3000

IMPORTANT:
- Keep this work inside final/.
- Do not copy node_modules to GitHub.
- Do not commit .env. The .env.example file is safe to commit.
- The product array in routes/pageRoutes.js is temporary for Task 1.
  Task 2 adds MongoDB and Task 3 replaces this sample data with database records.
- The Add to Cart buttons are only visual in Task 1. Cart functionality is Task 4.
