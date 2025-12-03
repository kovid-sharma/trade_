# Trade Analysis Tool

A React application for analyzing candlestick charts using Google's Gemini AI API.

## Features

- 📊 Upload candlestick chart images
- 🤖 AI-powered analysis using Gemini API
- ✏️ Editable reports
- 💾 Export reports as TXT or PDF
- 📱 Responsive design
- 🗂️ View all reports in a list

## Setup Instructions

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Create .env file**
   Create a `.env` file in the root directory with your Gemini API key:
   ```
   REACT_APP_GEMINI_API_KEY=AIzaSyBE0oFK2thtK6cVWb6v-KYYF_tIqElC9-A
   ```

3. **Start the Development Server**
   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Home.js          # Home page
│   ├── Upload.js        # Image upload component
│   ├── List.js          # Reports list view
│   └── ViewReport.js    # Individual report view with editing
├── App.js               # Main app component with routing
└── index.js             # Entry point
```

## Routes

- `/` - Home page
- `/upload` - Upload candlestick chart images
- `/list` - View all reports
- `/report/:id` - View and edit individual reports

## Usage

1. Navigate to the Upload page
2. Select or drag and drop a candlestick chart image
3. Click "Analyze Image" to send it to Gemini API
4. View the analysis report
5. Edit the report if needed
6. Export as TXT or PDF

## Technologies Used

- React 18
- React Router DOM
- Google Gemini API
- CSS3 (Responsive Design)

