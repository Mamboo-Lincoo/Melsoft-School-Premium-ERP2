# Create React App - cPanel Deployment Guide

## Complete Guide to Deploy Your School Dashboard to cPanel

This guide will help you deploy your **Melsoft School Premium ERP** React application to cPanel at:  
**https://zienetzim.co.zw/lin/site/**

---

## Prerequisites

Before starting, ensure you have:

1. **Node.js and npm** installed on your local machine
2. **cPanel access** to your hosting account
3. **FTP/SFTP credentials** (optional, but recommended)
4. **SSH access** (optional, for advanced users)
5. Basic knowledge of file management

---

## Part 1: Prepare Your Application

### Step 1: Install Dependencies

Open your terminal/command prompt in your project directory:

```bash
cd path/to/melsoft_school_premium_erp2
npm install
```

### Step 2: Update Configuration

The `package.json` has been updated with:
- **homepage**: `"https://zienetzim.co.zw/lin/site"` - This tells React where the app will be hosted

### Step 3: Build Your Application

Run the build command to create production-ready files:

```bash
npm run build
```

This creates a `build` folder with optimized production files.

**Build Output:**
```
build/
├── index.html
├── asset-manifest.json
├── manifest.json
├── robots.txt
├── static/
│   ├── css/
│   ├── js/
│   └── media/
└── ... (other files)
```

---

## Part 2: Upload to cPanel

### Method 1: File Manager (Easiest)

#### Step 1: Access cPanel File Manager

1. Log in to your cPanel account
2. Click **File Manager** in the Files section
3. Navigate to: `public_html/lin/site/`

**Note:** If the `lin/site/` folders don't exist, create them:
- Click **+ Folder** button
- Create folder named `lin`
- Open `lin` folder
- Create folder named `site`

#### Step 2: Upload Build Files

1. Open the `public_html/lin/site/` directory
2. Click **Upload** button in the toolbar
3. Select ALL files from your local `build` folder:
   - `index.html`
   - `asset-manifest.json`
   - `manifest.json`
   - `robots.txt`
   - The entire `static` folder
   - `.htaccess` file
   - All other files

4. Wait for upload to complete

**Important:** Make sure to upload the **contents** of the build folder, not the build folder itself!

#### Step 3: Verify File Structure

After upload, your structure should look like:

```
public_html/
└── lin/
    └── site/
        ├── .htaccess
        ├── index.html
        ├── asset-manifest.json
        ├── manifest.json
        ├── robots.txt
        └── static/
            ├── css/
            ├── js/
            └── media/
```

### Method 2: FTP/SFTP (Recommended for Large Files)

#### Step 1: Connect via FTP

1. Use an FTP client (FileZilla, WinSCP, Cyberduck)
2. Connect using your FTP credentials:
   - **Host:** ftp.zienetzim.co.zw (or your server IP)
   - **Username:** Your cPanel username
   - **Password:** Your cPanel password
   - **Port:** 21 (FTP) or 22 (SFTP)

#### Step 2: Navigate and Upload

1. Navigate to: `/public_html/lin/site/`
2. Upload all files from your `build` folder
3. Ensure `.htaccess` is uploaded (might be hidden)

#### Step 3: Set File Permissions

Right-click files/folders and set permissions:
- **Folders:** 755
- **Files:** 644
- **.htaccess:** 644

---

## Part 3: Configure .htaccess

The `.htaccess` file is crucial for React Router to work on Apache servers.

### Verify .htaccess Content

Make sure the `.htaccess` file in `public_html/lin/site/` contains:

```apache
RewriteEngine On
RewriteBase /lin/site/
RewriteCond %{REQUEST_FILENAME} -f [OR]
RewriteCond %{REQUEST_FILENAME} -d
RewriteRule ^ - [L]
RewriteRule ^ index.html [L]
