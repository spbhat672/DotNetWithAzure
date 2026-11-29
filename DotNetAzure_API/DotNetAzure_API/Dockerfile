# Runtime image
FROM mcr.microsoft.com/dotnet/aspnet:8.0 AS base
WORKDIR /app
 
ENV ASPNETCORE_HTTP_PORTS=8080
EXPOSE 8080
 
# Build image
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
 
COPY ["DotNetAzure_API.csproj", "./"]
 
COPY . .
 
# Remove Windows-generated build artifacts
RUN rm -rf bin obj
 
# Restore packages inside Linux
RUN dotnet restore "DotNetAzure_API.csproj"
 
# Publish application
RUN dotnet publish "DotNetAzure_API.csproj" \
    -c Release \
    -o /app/publish \
    --no-restore
 
# Final runtime image
FROM base AS final
WORKDIR /app
 
COPY --from=build /app/publish .
 
ENTRYPOINT ["dotnet", "DotNetAzure_API.dll"]