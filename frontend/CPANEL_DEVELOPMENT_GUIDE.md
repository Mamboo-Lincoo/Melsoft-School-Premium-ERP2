# cPanel Deployment Guide for Melsoft School Dashboard

## Overview
This guide will walk you through deploying your React/Next.js school dashboard to cPanel hosting at the URL: `https://zienetzim.co.zw/lin/site/`

---

## Prerequisites

1. **Node.js and npm** installed on your local machine
2. **cPanel access** to your hosting account
3. **FTP/SFTP credentials** or cPanel File Manager access
4. **SSH access** (optional but helpful for troubleshooting)

---

## Step 1: Build Your Application

### 1.1 Install Dependencies
Open your terminal in the project root directory and run:

```bash
npm install
```

### 1.2 Build the Static Site
Run the build command to create a production-ready static export:

```bash
npm run build
```

This will create an `out` folder containing all your static files.

### 1.3 Verify the Build
Check that the `out` folder contains:
- `index.html`
- `_next/` folder with static assets
- All your static files (images, fonts, etc.)

---

## Step 2: Prepare Files for Upload

### 2.1 Copy .htaccess File
The `.htaccess` file has been created in your project root. Make sure it's included when uploading.

### 2.2 Verify Configuration
Ensure the following files are configured correctly:
- `next.config.mjs` - ✅ Already configured with `basePath: '/lin/site'`
- `.htaccess` - ✅ Already created with proper routing rules
- `package.json` - ✅ Build script is ready

---

## Step 3: Upload to cPanel

### Option A: Using File Manager (Recommended for Beginners)

#### 3.1 Login to cPanel
- Navigate to: `https://zienetzim.co.zw:2083`
- Enter your cPanel username and password

#### 3.2 Navigate to File Manager
- In cPanel, find and click **"File Manager"**
- Navigate to `public_html/lin/site/` directory
- If the folders don't exist, create them:
  - Click **"+ Folder"**
  - Create `lin` folder
  - Inside `lin`, create `site` folder

#### 3.3 Upload Files
- Navigate to `public_html/lin/site/`
- Click **"Upload"** button
- **Important:** Upload the **contents** of the `out` folder, NOT the `out` folder itself
- Upload all files and folders from the `out` directory:
  - `index.html`
  - `_next/` folder
  - `chat/` folder
  - All other files and folders

#### 3.4 Upload .htaccess
- Make sure the `.htaccess` file is uploaded to `public_html/lin/site/`
- If it's not visible, click **"Settings"** (top right) and check **"Show Hidden Files (dotfiles)"**

#### 3.5 Set Permissions
- Right-click `.htaccess` file
- Select **"Change Permissions"**
- Set to **644** (Read/Write for owner, Read for group and public)

### Option B: Using FTP/SFTP

#### 3.1 Connect via FTP Client
Use FileZilla or any FTP client:
- **Host:** ftp.zienetzim.co.zw
- **Username:** Your FTP username
- **Password:** Your FTP password
- **Port:** 21 (FTP) or 22 (SFTP)

#### 3.2 Upload Files
- Navigate to `/public_html/lin/site/` on the remote server
- Upload all contents from your local `out` folder
- Upload the `.htaccess` file

---

## Step 4: Configure Environment Variables (If Needed)

If your app uses environment variables:

### 4.1 In cPanel
- Some cPanel versions don't support Node.js environment variables directly
- For static sites, use build-time environment variables

### 4.2 Update Your Build
Add environment variables before building:

```bash
# On Windows
set NEXT_PUBLIC_API_URL=https://zienetzim.co.zw/api
npm run build

# On Mac/Linux
NEXT_PUBLIC_API_URL=https://zienetzim.co.zw/api npm run build
```

---

## Step 5: Test Your Deployment

### 5.1 Access Your Site
Navigate to: `https://zienetzim.co.zw/lin/site/`

### 5.2 Test All Routes
- Dashboard: `https://zienetzim.co.zw/lin/site/`
- Chat Page: `https://zienetzim.co.zw/lin/site/chat/`

### 5.3 Check Browser Console
- Press F12 to open Developer Tools
- Check Console for any errors
- Check Network tab to ensure all assets load correctly

---

## Step 6: Troubleshooting Common Issues

### Issue 1: 404 Errors on Routes
**Solution:** Ensure `.htaccess` file is present and properly configured

```apache
# Check that this line exists in .htaccess
RewriteRule ^(.*)$ /lin/site/index.html [L]
