# .NET + React Progressive Web App

A full-stack Progressive Web App built with React (TypeScript) on the frontend and ASP.NET Core on the backend.

## Features

### Frontend (React + Vite)
- ✅ Progressive Web App with offline support
- ✅ Service Worker with automatic updates
- ✅ Installable as a native app on mobile and desktop
- ✅ TypeScript for type safety
- ✅ API client configured for .NET backend
- ✅ Modern React with hooks
- ✅ Vite for fast development and optimized builds

### Backend (.NET)
- 🔧 ASP.NET Core Web API (to be set up)
- 🔧 RESTful API architecture
- 🔧 CORS configured for React frontend
- 🔧 Ready for database integration

## Project Structure

```
claudeTest/
├── client/                 # React frontend
│   ├── public/            # Static assets and PWA icons
│   ├── src/
│   │   ├── hooks/         # Custom React hooks (PWA, API)
│   │   ├── services/      # API client
│   │   ├── types/         # TypeScript type definitions
│   │   └── App.tsx        # Main application component
│   ├── vite.config.ts     # Vite configuration with PWA plugin
│   └── package.json
│
└── server/                # .NET backend (to be created)
    └── (your .NET project will go here)
```

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **.NET SDK** (v8.0 or higher) - [Download](https://dotnet.microsoft.com/download)

### Frontend Setup

1. **Navigate to the client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`

4. **Build for production:**
   ```bash
   npm run build
   ```

### Backend Setup (.NET)

Since the .NET SDK is not available in the Claude Code environment, you'll need to set up the backend on your local machine.

#### Option 1: Create a new ASP.NET Core Web API

1. **Navigate to the server directory:**
   ```bash
   cd server
   ```

2. **Create a new Web API project:**
   ```bash
   dotnet new webapi -n YourProjectName
   cd YourProjectName
   ```

3. **Configure CORS for React frontend:**

   Update `Program.cs`:
   ```csharp
   var builder = WebApplication.CreateBuilder(args);

   // Add services
   builder.Services.AddControllers();
   builder.Services.AddEndpointsApiExplorer();
   builder.Services.AddSwaggerGen();

   // Add CORS
   builder.Services.AddCors(options =>
   {
       options.AddPolicy("ReactApp", policy =>
       {
           policy.WithOrigins("http://localhost:5173", "http://localhost:5000")
                 .AllowAnyHeader()
                 .AllowAnyMethod();
       });
   });

   var app = builder.Build();

   // Configure middleware
   if (app.Environment.IsDevelopment())
   {
       app.UseSwagger();
       app.UseSwaggerUI();
   }

   app.UseCors("ReactApp");
   app.UseHttpsRedirection();
   app.UseAuthorization();
   app.MapControllers();

   app.Run();
   ```

4. **Create a sample API controller:**

   Create `Controllers/SampleController.cs`:
   ```csharp
   using Microsoft.AspNetCore.Mvc;

   namespace YourProjectName.Controllers;

   [ApiController]
   [Route("api/[controller]")]
   public class SampleController : ControllerBase
   {
       [HttpGet]
       public IActionResult Get()
       {
           return Ok(new { message = "Hello from .NET API!", timestamp = DateTime.UtcNow });
       }

       [HttpGet("{id}")]
       public IActionResult GetById(int id)
       {
           return Ok(new { id, message = $"Item {id}", timestamp = DateTime.UtcNow });
       }

       [HttpPost]
       public IActionResult Post([FromBody] object data)
       {
           return Ok(new { message = "Data received", data, timestamp = DateTime.UtcNow });
       }
   }
   ```

5. **Update application URL:**

   Edit `Properties/launchSettings.json` to use port 5000:
   ```json
   {
     "profiles": {
       "http": {
         "commandName": "Project",
         "launchBrowser": true,
         "launchUrl": "swagger",
         "applicationUrl": "http://localhost:5000",
         "environmentVariables": {
           "ASPNETCORE_ENVIRONMENT": "Development"
         }
       }
     }
   }
   ```

6. **Run the backend:**
   ```bash
   dotnet run
   ```

   The API will be available at `http://localhost:5000`

#### Option 2: Use existing .NET project

If you have an existing .NET project:

1. Move it to the `server/` directory
2. Ensure CORS is configured (see step 3 above)
3. Configure it to run on port 5000

## Using the API Client

The frontend includes a pre-configured API client in `client/src/services/api.ts`.

### Example usage:

```typescript
import { api } from './services/api';

// GET request
const data = await api.get<YourType>('/sample');

// POST request
const result = await api.post<ResponseType>('/sample', { name: 'value' });

// Using the custom hook
import { useApi } from './hooks/useApi';

function MyComponent() {
  const { data, loading, error } = useApi<SampleType>('/sample');

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <div>{JSON.stringify(data)}</div>;
}
```

## PWA Features

### Service Worker

The app automatically generates and registers a service worker that:
- Caches assets for offline use
- Implements network-first strategy for API calls
- Shows update notifications when a new version is available

### Installation

Users can install the app:
- **Desktop (Chrome/Edge):** Click the install icon in the address bar
- **Mobile:** Use "Add to Home Screen" from the browser menu
- **In-app:** Click the "📱 Install App" button when available

### Testing PWA Features

1. **Build the app:**
   ```bash
   cd client
   npm run build
   npm run preview
   ```

2. **Test in Chrome DevTools:**
   - Open DevTools → Application tab
   - Check "Service Workers" and "Manifest"
   - Use "Lighthouse" to audit PWA features

## Environment Variables

### Frontend (.env file in client/)

Create a `.env` file in the `client/` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

### Backend (appsettings.json)

Configure your .NET app in `appsettings.json`:

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information"
    }
  },
  "AllowedHosts": "*",
  "ConnectionStrings": {
    "DefaultConnection": "your-connection-string-here"
  }
}
```

## Development Workflow

1. **Start the backend:**
   ```bash
   cd server/YourProjectName
   dotnet run
   ```

2. **Start the frontend (in another terminal):**
   ```bash
   cd client
   npm run dev
   ```

3. **Make changes:**
   - Frontend changes will hot-reload automatically
   - Backend changes will rebuild when using `dotnet watch run`

## Production Deployment

### Frontend

1. Build the React app:
   ```bash
   cd client
   npm run build
   ```

2. Deploy the `dist/` folder to your hosting service (Netlify, Vercel, etc.)

### Backend

1. Publish the .NET app:
   ```bash
   cd server/YourProjectName
   dotnet publish -c Release -o ./publish
   ```

2. Deploy to your hosting service (Azure, AWS, etc.)

### Serve Frontend from .NET (Optional)

You can serve the React build from .NET:

1. Copy `client/dist/` to `server/YourProjectName/wwwroot/`
2. Update `Program.cs`:
   ```csharp
   app.UseDefaultFiles();
   app.UseStaticFiles();
   app.MapFallbackToFile("index.html");
   ```

## Troubleshooting

### PWA not installing
- Ensure you're using HTTPS (or localhost)
- Check Service Worker registration in DevTools
- Verify manifest.json is being served

### API calls failing
- Check CORS configuration in .NET backend
- Verify API URL in `vite.config.ts` proxy settings
- Check backend is running on port 5000

### TypeScript errors
- Run `npm install` to ensure all dependencies are installed
- Check `tsconfig.json` for configuration issues

## PWA Icon Generation

The project includes placeholder icons. To generate proper PWA icons:

1. Create a 512x512 source image
2. Use a tool like [PWA Asset Generator](https://github.com/elegantapp/pwa-asset-generator):
   ```bash
   npx pwa-asset-generator logo.png ./client/public --manifest ./client/public/manifest.json
   ```

## Resources

- [Vite Documentation](https://vitejs.dev/)
- [React Documentation](https://react.dev/)
- [ASP.NET Core Documentation](https://docs.microsoft.com/aspnet/core/)
- [PWA Documentation](https://web.dev/progressive-web-apps/)
- [vite-plugin-pwa](https://vite-pwa-org.netlify.app/)

## License

MIT
