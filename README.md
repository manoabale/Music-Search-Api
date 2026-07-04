# Music-Search-Api


A simple Express API wrapper for the iTunes Search API.

## Routes
- GET / → API status
- GET /search?q=keyword → search songs by keyword

## Example
GET /search?q=weeknd

Response:
[
  {
    "id": 123456,
    "title": "Blinding Lights",
    "artist": "The Weeknd",
    "album": "After Hours",
    "artwork": "https://is4-ssl.mzstatic.com/image/thumb/Music123/v4/.../100x100bb.jpg",
    "preview": "https://audio-ssl.itunes.apple.com/.../m4a"
  }
]

## Run locally
npm install  
npm start

## Deployment
Deploy easily on Render, Railway, or Vercel.  
Replace the API_URL in your frontend with your deployed endpoint.
