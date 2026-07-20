# ShortURL

A URL shortening service built with JavaScript.

## Description

ShortURL is a simple and efficient URL shortening application that allows users to convert long URLs into short, manageable links.

## Features

- Shorten long URLs into compact links
- Easy to use interface
- Built with JavaScript
- Tracks visit history for analytics

## Project Structure

```bash
shorturl/
├── connect.js
├── index.js
├── package.json
├── controllers/
│   └── url.controllers.js
├── models/
│   └── url.models.js
└── routes/
    └── url.routes.js
```

## Code Flow

1. `index.js` loads environment variables, connects to MongoDB, sets up the Express app, and starts the server.
2. Requests to `/url` are routed to `routes/url.routes.js`.
3. `routes/url.routes.js` maps:
   - `POST /url` to create a new short URL
   - `GET /url/analytics/:shortId` to fetch analytics for a short URL
4. `controllers/url.controllers.js` handles the business logic:
   - Generates an 8-character short ID using `shortid`
   - Saves the original URL and short ID in MongoDB
   - Looks up analytics data for a short URL
5. `models/url.models.js` defines the MongoDB schema for each shortened URL, including:
   - `shortId`
   - `redirectUrl`
   - `visitHistory`
6. When a user visits `/:shortId`, `index.js` finds the matching URL, stores a visit timestamp, and redirects the user to the original URL.

## Installation

1. Clone the repository:
```bash
git clone https://github.com/srivastava-aryan/shorturl.git
```

2. Navigate to the project directory:
```bash
cd shorturl
```

3. Install dependencies and set up your environment variables.

4. Start the application.

## Usage

[Add specific usage instructions for your URL shortener here]

## Technologies Used

- JavaScript
- Express
- MongoDB
- Mongoose
- shortid
- dotenv

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

[Add your license information here]

## Author

srivastava-aryan

## Contact

For any questions or suggestions, please open an issue in the repository.
