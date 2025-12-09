# Search API App

A web application that uses [SearchAPI.io](https://www.searchapi.io/) to conduct searches across multiple search engines.

## Features

- Search across multiple engines: Google, Bing, DuckDuckGo, YouTube, Baidu
- Clean, responsive user interface
- Pagination support
- Real-time API status indicator

## Setup

1. **Clone the repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure your API key**

   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your SearchAPI.io API key:
   ```
   SEARCHAPI_API_KEY=your_actual_api_key
   ```

   Get your API key from: https://www.searchapi.io/

4. **Start the application**
   ```bash
   npm start
   ```

5. **Open in browser**

   Navigate to http://localhost:3000

## API Endpoints

### GET /api/search

Performs a search query.

**Query Parameters:**
- `q` (required): Search query
- `engine` (optional): Search engine to use (default: `google`)
  - Options: `google`, `bing`, `duckduckgo`, `youtube`, `baidu`
- `page` (optional): Page number (default: `1`)

**Example:**
```
GET /api/search?q=nodejs+tutorials&engine=google&page=1
```

### GET /api/health

Returns the health status of the API.

**Response:**
```json
{
  "status": "ok",
  "apiKeyConfigured": true
}
```

## License

MIT
