#!/bin/bash
set -e

APP_DIR="/var/www/html/paywalled"
PORT=3001

echo "========================================="
echo " VaultSell Deployment Script"
echo "========================================="

# 1. Extract if archive exists
if [ -f /home/ec2-user/paywalled_deploy.tar.gz ]; then
  echo "[1/7] Extracting project files..."
  mkdir -p $APP_DIR
  tar -xzf /home/ec2-user/paywalled_deploy.tar.gz --strip-components=1 -C $APP_DIR
  echo "Done."
else
  echo "[1/7] Archive not found, skipping extract (files already in place)"
fi

# 2. Write .env
echo "[2/7] Writing .env file..."
cat > $APP_DIR/.env << 'ENVEOF'
DATABASE_URL=postgresql://vaultsell:vaultsell_db_pass_2025@127.0.0.1:5432/vaultsell
AUTH_SECRET=vaultsell_auth_secret_change_in_production
NEXTAUTH_URL=https://paywalled.sashtisoft.com
STRIPE_SECRET_KEY=sk_test_placeholder
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_placeholder
STRIPE_WEBHOOK_SECRET=whsec_placeholder
R2_ENDPOINT=https://placeholder.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=placeholder
R2_SECRET_ACCESS_KEY=placeholder
R2_BUCKET_NAME=vaultsell-files
RESEND_API_KEY=re_placeholder
EMAIL_FROM=noreply@sashtisoft.com
NEXT_PUBLIC_APP_URL=https://paywalled.sashtisoft.com
ENVEOF
echo "Done."

# 3. Install dependencies
echo "[3/7] Installing npm dependencies (this takes 2-3 minutes)..."
cd $APP_DIR
npm install --legacy-peer-deps
echo "Done."

# 4. Generate Prisma client
echo "[4/7] Generating Prisma client..."
cd $APP_DIR
npx prisma generate
echo "Done."

# 5. Run DB migrations
echo "[5/7] Running database migrations..."
cd $APP_DIR
npx prisma migrate deploy 2>/dev/null || npx prisma db push --accept-data-loss
echo "Done."

# 6. Build Next.js
echo "[6/7] Building Next.js app (this takes 1-2 minutes)..."
cd $APP_DIR
npm run build
echo "Done."

# 7. Start with pm2
echo "[7/7] Starting app with pm2 on port $PORT..."
cd $APP_DIR
pm2 delete vaultsell 2>/dev/null || true
PORT=$PORT pm2 start npm --name vaultsell -- start
pm2 save
echo "Done."

# 8. Apache vhost
echo "[8/8] Configuring Apache virtual host..."
sudo tee /etc/httpd/conf.d/paywalled.conf > /dev/null << 'APACHEEOF'
<VirtualHost *:80>
    ServerName paywalled.sashtisoft.com

    ProxyPreserveHost On
    ProxyPass / http://127.0.0.1:3001/
    ProxyPassReverse / http://127.0.0.1:3001/

    RewriteEngine on
    RewriteCond %{SERVER_NAME} =paywalled.sashtisoft.com
    RewriteRule ^ https://%{SERVER_NAME}%{REQUEST_URI} [END,NE,R=permanent]

    ErrorLog /var/log/httpd/paywalled-error.log
    CustomLog /var/log/httpd/paywalled-access.log combined
</VirtualHost>
APACHEEOF

sudo systemctl reload httpd
echo "Apache reloaded."

echo ""
echo "========================================="
echo " Deployment complete!"
echo " App running at: http://paywalled.sashtisoft.com"
echo " Next: Run certbot for SSL"
echo "   sudo certbot --apache -d paywalled.sashtisoft.com"
echo "========================================="
