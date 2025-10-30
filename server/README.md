# .NET Backend Setup

This directory is where your ASP.NET Core Web API project should be created.

## Quick Start

### Create a new Web API project

```bash
cd server
dotnet new webapi -n YourProjectName
cd YourProjectName
```

### Required Configuration

#### 1. CORS Setup (Program.cs)

Add CORS to allow the React frontend to communicate with the API:

```csharp
var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Configure CORS for React app
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactApp", policy =>
    {
        policy.WithOrigins("http://localhost:5173", "http://localhost:5000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials(); // If you need cookies/auth
    });
});

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("ReactApp"); // Important: Place before UseAuthorization
app.UseHttpsRedirection();
app.UseAuthorization();
app.MapControllers();

app.Run();
```

#### 2. Configure Port (Properties/launchSettings.json)

Set the API to run on port 5000:

```json
{
  "$schema": "http://json.schemastore.org/launchsettings.json",
  "profiles": {
    "http": {
      "commandName": "Project",
      "dotnetRunMessages": true,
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

### Sample Controller

Create `Controllers/WeatherController.cs`:

```csharp
using Microsoft.AspNetCore.Mvc;

namespace YourProjectName.Controllers;

[ApiController]
[Route("api/[controller]")]
public class WeatherController : ControllerBase
{
    private static readonly string[] Summaries = new[]
    {
        "Freezing", "Bracing", "Chilly", "Cool", "Mild",
        "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
    };

    [HttpGet]
    public IActionResult Get()
    {
        var forecast = Enumerable.Range(1, 5).Select(index => new
        {
            Date = DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            TemperatureC = Random.Shared.Next(-20, 55),
            Summary = Summaries[Random.Shared.Next(Summaries.Length)]
        }).ToArray();

        return Ok(forecast);
    }

    [HttpGet("{id}")]
    public IActionResult GetById(int id)
    {
        return Ok(new
        {
            Id = id,
            Date = DateOnly.FromDateTime(DateTime.Now),
            TemperatureC = Random.Shared.Next(-20, 55),
            Summary = Summaries[Random.Shared.Next(Summaries.Length)]
        });
    }

    [HttpPost]
    public IActionResult Create([FromBody] WeatherRequest request)
    {
        return Ok(new
        {
            Message = "Weather data created",
            Data = request,
            Timestamp = DateTime.UtcNow
        });
    }
}

public record WeatherRequest(string Location, int TemperatureC);
```

### Run the Backend

```bash
dotnet run
```

Or with hot reload:

```bash
dotnet watch run
```

### Test the API

Once running, visit:
- Swagger UI: `http://localhost:5000/swagger`
- API endpoint: `http://localhost:5000/api/weather`

## Project Structure

Recommended structure for your .NET project:

```
server/YourProjectName/
├── Controllers/        # API controllers
├── Models/            # Data models
├── Services/          # Business logic
├── Data/              # Database context (if using EF Core)
├── DTOs/              # Data Transfer Objects
├── Program.cs         # Application entry point
├── appsettings.json   # Configuration
└── YourProjectName.csproj
```

## Common Packages

### Entity Framework Core (Database)

```bash
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
dotnet add package Microsoft.EntityFrameworkCore.Tools
```

### Authentication

```bash
dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
```

### Logging

```bash
dotnet add package Serilog.AspNetCore
```

## Database Setup (Entity Framework Core)

### 1. Install EF Core tools globally:

```bash
dotnet tool install --global dotnet-ef
```

### 2. Create DbContext:

```csharp
using Microsoft.EntityFrameworkCore;

public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options)
        : base(options)
    {
    }

    public DbSet<YourModel> YourModels { get; set; }
}
```

### 3. Register in Program.cs:

```csharp
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));
```

### 4. Run migrations:

```bash
dotnet ef migrations add InitialCreate
dotnet ef database update
```

## Environment Configuration

### appsettings.Development.json

```json
{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  },
  "ConnectionStrings": {
    "DefaultConnection": "Server=(localdb)\\mssqllocaldb;Database=YourDb;Trusted_Connection=true;"
  },
  "AllowedHosts": "*"
}
```

## Deployment

### Azure

```bash
dotnet publish -c Release -o ./publish
```

Then deploy using Azure CLI or Visual Studio.

### Docker

Create `Dockerfile`:

```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
EXPOSE 5000

FROM mcr.microsoft.com/dotnet/sdk:8.0 AS build
WORKDIR /src
COPY ["YourProjectName.csproj", "./"]
RUN dotnet restore
COPY . .
RUN dotnet build -c Release -o /app/build

FROM build AS publish
RUN dotnet publish -c Release -o /app/publish

FROM base AS final
WORKDIR /app
COPY --from=publish /app/publish .
ENTRYPOINT ["dotnet", "YourProjectName.dll"]
```

Build and run:

```bash
docker build -t yourapp .
docker run -p 5000:5000 yourapp
```

## Integration with React Frontend

The React app (in `../client`) is configured to proxy API requests to `http://localhost:5000/api`.

All API endpoints should be prefixed with `/api`:
- ✅ `http://localhost:5000/api/weather`
- ❌ `http://localhost:5000/weather`

## Resources

- [ASP.NET Core Documentation](https://docs.microsoft.com/aspnet/core/)
- [Entity Framework Core](https://docs.microsoft.com/ef/core/)
- [Web API Best Practices](https://docs.microsoft.com/aspnet/core/web-api/)
