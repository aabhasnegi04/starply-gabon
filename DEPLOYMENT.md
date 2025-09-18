# Deployment Guide - Star Ply Gabon Client Portal

## Hosting Setup

### Frontend: `https://client.akstrends.in`
### Backend: `https://clt.akstrends.in`

## Prerequisites

1. **Plesk Access** with Node.js support
2. **Domain Configuration** for both domains
3. **SSL Certificates** (recommended)
4. **Database Access** (MSSQL)

## Frontend Deployment

### 1. Build Production Version
```bash
cd frontend
npm install
npm run build:prod
```

**Note**: The build script uses `cross-env` for Windows compatibility. If you encounter issues, ensure `cross-env` is installed:
```bash
npm install --save-dev cross-env
```

### 2. Upload to Plesk
- Upload the `dist` folder contents to `https://client.akstrends.in`
- Configure as a static website

### 3. Plesk Configuration
- **Document Root**: `/dist`
- **Index File**: `index.html`
- **Error Pages**: Configure 404 to redirect to `index.html` (for React Router)

### 4. .htaccess Configuration (Apache)
```apache
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

## Backend Deployment

### 1. Prepare Backend
```bash
cd backend
npm install
```

### 2. Environment Configuration
Create `.env` file in backend directory:
```env
NODE_ENV=production
PORT=4000
DB_SERVER=your_mssql_server
DB_DATABASE=your_database_name
DB_USER=your_username
DB_PASSWORD=your_password
```

### 3. Upload to Plesk
- Upload backend files to `https://clt.akstrends.in`
- Configure as Node.js application

### 4. Plesk Node.js Configuration
- **Node.js Version**: Latest LTS
- **Application Root**: `/`
- **Application URL**: `https://clt.akstrends.in`
- **Application Startup File**: `index.js`
- **Node.js Environment**: `production`

### 5. Process Manager Configuration
```json
{
  "name": "star-ply-backend",
  "script": "index.js",
  "instances": 1,
  "env": {
    "NODE_ENV": "production"
  }
}
```

## Database Configuration

### 1. MSSQL Connection
- Ensure database server is accessible from Plesk
- Configure connection string in backend `.env`
- Test connection using `/api/test-db` endpoint

### 2. Required Stored Procedures
- `proc_userlogin`
- `proc_search_cont_fordoc2`
- `proc_clientsearchby`

## SSL Configuration

### 1. Frontend SSL
- Configure SSL certificate for `client.akstrends.in`
- Enable HTTPS redirect

### 2. Backend SSL
- Configure SSL certificate for `clt.akstrends.in`
- Update CORS settings if needed

## Testing Deployment

### 1. Frontend Tests
- Visit `https://client.akstrends.in`
- Test login functionality
- Test document search
- Test mobile responsiveness

### 2. Backend Tests
- Test API endpoints: `https://clt.akstrends.in/api/test-db`
- Test authentication: `https://clt.akstrends.in/api/auth/login`
- Test document search: `https://clt.akstrends.in/api/docs/container`

## Development Workflow

### 1. Local Development
```bash
# Frontend
cd frontend
npm run dev

# Backend
cd backend
npm start
```

### 2. Production Updates
1. Make changes locally
2. Test thoroughly
3. Build frontend: `npm run build:prod`
4. Upload to Plesk
5. Restart backend if needed

## Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check CORS configuration in backend
   - Verify domain URLs are correct

2. **Database Connection**
   - Verify database credentials
   - Check network connectivity
   - Test with `/api/test-db` endpoint

3. **404 Errors (Frontend)**
   - Ensure .htaccess is configured
   - Check React Router configuration

4. **SSL Issues**
   - Verify SSL certificates are valid
   - Check mixed content warnings

### Logs
- **Frontend**: Check browser console
- **Backend**: Check Plesk Node.js logs
- **Database**: Check MSSQL logs

## Security Considerations

1. **Environment Variables**: Never commit `.env` files
2. **Database**: Use strong passwords and limit access
3. **SSL**: Always use HTTPS in production
4. **CORS**: Restrict to specific domains
5. **Rate Limiting**: Consider implementing rate limiting

## Monitoring

1. **Uptime Monitoring**: Set up monitoring for both domains
2. **Error Tracking**: Implement error logging
3. **Performance**: Monitor response times
4. **Database**: Monitor connection pool usage
