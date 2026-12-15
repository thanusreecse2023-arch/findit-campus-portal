FINDIT - COMPLETE PROJECT (DARK GREEN + WHITE)

This is the complete project folder. It does not contain node_modules or your private MongoDB .env.

SIMPLE REPLACEMENT:
1) Close/stop the running frontend and backend terminals (Ctrl+C).
2) Rename your existing folder `findit-portal` to `findit-portal-backup`.
3) Extract this ZIP. It contains a folder named `findit-portal`.
4) Move the extracted `findit-portal` folder into the same parent location where your old project was.
5) Open that new folder in VS Code.
6) Create `backend/.env` (instructions below). Never share this file.

Create backend/.env with these 2 lines, using your own Atlas connection details:
MONGO_URI=YOUR_MONGODB_ATLAS_CONNECTION_STRING
PORT=5000

In the first VS Code terminal (project root):
npm.cmd install
npm.cmd run dev

In a second terminal:
cd backend
npm.cmd install
npm.cmd start

Open http://localhost:5173
Admin login: admin
Password: 1234

The admin can add found items with a picture. The picture is compressed in your browser and stored as an image data URL in MongoDB.
Do not delete your backup until you confirm the new project works.
