
## Prerequisites

- Node.js (v16 or higher)
- Infura API key (for Unichain access)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:

Replace `INFURA_API_KEY=your_infura_api_key_here` with your actual Infura API key.

## Running the Project

1. Start the server:
```bash
npm start
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Click "Fetch Data" to retrieve pool information

## Project Structure

```
doma_project/
├── index.ts          # Pool data fetching logic
├── server.ts         # Express server
├── index.html        # Frontend interface
├── package.json      # Dependencies
├── tsconfig.json     # TypeScript configuration
```


