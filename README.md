# Product Service - Microservice

A comprehensive product management microservice with advanced filtering, stock management, and category operations.

## 🚀 Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment is already configured:**
   ```bash
   # .env file is already created with default values
   # Edit .env file if you need to change any configuration
   ```

3. **Start the service:**
   ```bash
   npm start
   ```

4. **For development with auto-reload:**
   ```bash
   npm run dev
   ```

## 📡 API Endpoints

### Health Check
- `GET /health` - Service health status and metrics

### Product Management
- `GET /` - Get all products with advanced filtering
- `GET /:id` - Get product by ID
- `POST /` - Create new product
- `PUT /:id` - Update product (full update)
- `PATCH /:id` - Partial update product
- `DELETE /:id` - Delete product

### Stock Management
- `PATCH /:id/stock` - Update product stock (add/subtract)
- `GET /?inStock=true` - Filter products in stock

### Search & Filtering
- `GET /search/:query` - Search products by name or category
- `GET /?category=Electronics` - Filter by category
- `GET /?minPrice=100&maxPrice=500` - Filter by price range
- `GET /categories/list` - Get all available categories

### Query Parameters for GET /
- `category` - Filter by category (case-insensitive)
- `minPrice` - Minimum price filter (number)
- `maxPrice` - Maximum price filter (number)
- `inStock` - Filter products in stock (true/false)

## 🧪 Testing

The service will be available at `http://localhost:3002`

### Test Commands

```bash
# Health check
curl http://localhost:3002/health

# Get all products
curl http://localhost:3002/

# Get product by ID
curl http://localhost:3002/1

# Create new product
curl -X POST http://localhost:3002/ \
  -H "Content-Type: application/json" \
  -d '{"name":"New Product","price":99.99,"category":"Electronics","stock":50}'

# Update product
curl -X PUT http://localhost:3002/1 \
  -H "Content-Type: application/json" \
  -d '{"name":"Updated Product","price":149.99,"category":"Electronics","stock":75}'

# Update stock
curl -X PATCH http://localhost:3002/1/stock \
  -H "Content-Type: application/json" \
  -d '{"quantity":10,"operation":"add"}'

# Search products
curl http://localhost:3002/search/laptop

# Filter by category
curl http://localhost:3002/?category=Electronics

# Filter by price range
curl http://localhost:3002/?minPrice=100&maxPrice=500

# Get categories
curl http://localhost:3002/categories/list

# Delete product
curl -X DELETE http://localhost:3002/1
```

## ⚙️ Configuration

Edit `.env` file to configure:

### Core Settings
- **PORT**: Server port (default: 3002)
- **NODE_ENV**: Environment (development/production)

### Security & CORS
- **CORS_ORIGIN**: CORS origin (default: *)
- **HELMET_ENABLED**: Enable security headers (default: true)

### Future Database Configuration
- **DB_HOST**: Database host
- **DB_PORT**: Database port
- **DB_NAME**: Database name
- **DB_USER**: Database username
- **DB_PASSWORD**: Database password

### Future File Upload Configuration
- **MAX_FILE_SIZE**: Maximum file size for uploads
- **UPLOAD_PATH**: Path for uploaded files

### Future Cache Configuration
- **REDIS_HOST**: Redis host for caching
- **REDIS_PORT**: Redis port
- **CACHE_TTL**: Cache time-to-live

### Future Rate Limiting
- **RATE_LIMIT_WINDOW_MS**: Rate limit window
- **RATE_LIMIT_MAX_REQUESTS**: Max requests per window

## 🏗️ Architecture

### Data Model
```javascript
{
  id: number,
  name: string,
  price: number,
  category: string,
  stock: number,
  createdAt: string,
  updatedAt: string
}
```

### Service Features
- **In-Memory Storage**: Currently uses in-memory storage for demo
- **Advanced Filtering**: Multi-parameter filtering support
- **Stock Management**: Add/subtract stock operations
- **Category Management**: Dynamic category listing
- **Input Validation**: Comprehensive request validation
- **Error Handling**: Structured error responses

## ✨ Features

### Core Functionality
- **CRUD Operations**: Complete product lifecycle management
- **Advanced Filtering**: Multi-parameter product filtering
- **Stock Management**: Inventory tracking and updates
- **Search Functionality**: Full-text search across product fields
- **Category Management**: Dynamic category operations

### Business Logic
- **Price Validation**: Positive price validation
- **Stock Validation**: Non-negative stock validation
- **Stock Operations**: Add/subtract stock with validation
- **Category Filtering**: Case-insensitive category matching
- **Price Range Filtering**: Min/max price filtering

### Security
- **CORS Support**: Configurable cross-origin requests
- **Helmet Integration**: Security headers
- **Input Sanitization**: XSS protection
- **Rate Limiting**: Ready for rate limiting implementation

### Monitoring
- **Health Checks**: Service availability monitoring
- **Request Logging**: HTTP request logging
- **Error Tracking**: Detailed error logging
- **Performance Metrics**: Response time tracking

### Data Management
- **Data Validation**: Required field validation
- **Soft Updates**: Partial update support
- **Audit Trail**: Created/updated timestamps
- **Unique Constraints**: Product name uniqueness (future)

## 🔧 Development

### Prerequisites
- Node.js 16+
- npm or yarn

### Scripts
- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run tests (to be implemented)

### Dependencies
- **express**: Web framework
- **cors**: Cross-origin resource sharing
- **helmet**: Security middleware
- **morgan**: HTTP request logger
- **dotenv**: Environment variable management

### Project Structure
```
node-api-product-service/
├── app/
│   └── server.js          # Main server file
├── package.json           # Dependencies and scripts
├── env.example           # Environment variables template
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## 🚀 Production Deployment

### Environment Setup
1. Set `NODE_ENV=production`
2. Configure database connection (when implemented)
3. Set up file upload storage (when implemented)
4. Configure caching (when implemented)

### Docker Support
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3002
CMD ["npm", "start"]
```

### Database Integration (Future)
- PostgreSQL/MongoDB integration
- Connection pooling
- Migration support
- Backup strategies

## 📝 API Documentation

### Health Check Response
```json
{
  "status": "OK",
  "service": "Product Service",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "productCount": 4
}
```

### Product Object
```json
{
  "id": 1,
  "name": "Laptop",
  "price": 999.99,
  "category": "Electronics",
  "stock": 50,
  "createdAt": "2024-01-01T00:00:00.000Z",
  "updatedAt": "2024-01-01T00:00:00.000Z"
}
```

### Stock Update Request
```json
{
  "quantity": 10,
  "operation": "add"  // or "subtract"
}
```

### Filtered Products Response
```json
{
  "message": "Products retrieved successfully",
  "count": 2,
  "filters": {
    "category": "Electronics",
    "minPrice": "100",
    "maxPrice": "1000",
    "inStock": "true"
  },
  "products": [/* product objects */]
}
```

### Error Response Format
```json
{
  "error": "Validation failed",
  "message": "Name, price, and category are required"
}
```

### Success Response Format
```json
{
  "message": "Product created successfully",
  "product": { /* product object */ }
}
```

## 🔄 API Gateway Integration

This service is designed to work with an API Gateway:

### Gateway Configuration
- **Service URL**: `http://localhost:3002` (local) or `http://product-service:3002` (Docker)
- **Health Endpoint**: `/health`
- **Route Prefix**: `/api/products`

### Request Flow
1. Client → API Gateway → Product Service
2. Product Service processes request
3. Product Service → API Gateway → Client

## 🧪 Testing Strategy

### Unit Tests (Future)
- Service logic testing
- Validation testing
- Stock operation testing
- Filtering logic testing

### Integration Tests (Future)
- API endpoint testing
- Database integration testing
- Gateway integration testing

### Load Testing (Future)
- Performance benchmarking
- Concurrent request testing
- Stress testing

## 🔮 Future Enhancements

### Planned Features
- **Database Integration**: PostgreSQL/MongoDB support
- **File Upload**: Product image upload
- **Image Processing**: Image resizing and optimization
- **Caching**: Redis-based caching for performance
- **Search Engine**: Elasticsearch integration
- **Inventory Management**: Advanced stock tracking
- **Product Variants**: Size, color, model variants
- **Price History**: Price tracking over time
- **Product Reviews**: Customer review system
- **Recommendations**: Product recommendation engine

### Scalability
- **Horizontal Scaling**: Multiple service instances
- **Load Balancing**: Service load distribution
- **Database Sharding**: Data partitioning
- **Caching Layer**: Distributed caching
- **CDN Integration**: Content delivery network

### Business Features
- **Discount Management**: Product discounts and promotions
- **Bulk Operations**: Bulk product import/export
- **Product Analytics**: Sales and performance analytics
- **Inventory Alerts**: Low stock notifications
- **Product Lifecycle**: Product status management

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details
