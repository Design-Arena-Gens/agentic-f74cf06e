# 🚀 Setup Guide - Animal Video Automation

## ✅ Deployment Complete!

Your application is live at: **https://agentic-f74cf06e.vercel.app**

## 📋 Next Steps to Activate Automation

### 1. Get Replicate API Key (Required for Video Generation)

1. Visit [replicate.com](https://replicate.com)
2. Sign up or log in
3. Navigate to **Account Settings** → **API Tokens**
4. Copy your API token
5. Go to your Vercel project: https://vercel.com/arcada-agentic-models/agentic-f74cf06e/settings/environment-variables
6. Add environment variable:
   - **Name**: `REPLICATE_API_KEY`
   - **Value**: Your API token
   - **Environment**: Production, Preview, Development

### 2. Get YouTube API Credentials (Required for Uploading)

#### Step A: Create Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project (e.g., "Animal Video Automation")
3. Enable **YouTube Data API v3**:
   - Go to APIs & Services → Library
   - Search for "YouTube Data API v3"
   - Click Enable

#### Step B: Create OAuth Credentials
1. Go to **APIs & Services** → **Credentials**
2. Click **Create Credentials** → **OAuth client ID**
3. Configure consent screen if prompted
4. Choose **Web application**
5. Add authorized redirect URI: `https://developers.google.com/oauthplayground`
6. Save and copy your **Client ID** and **Client Secret**

#### Step C: Get Refresh Token
1. Visit [OAuth 2.0 Playground](https://developers.google.com/oauthplayground)
2. Click the gear icon (⚙️) in the top right
3. Check "Use your own OAuth credentials"
4. Enter your Client ID and Client Secret
5. In Step 1, find and select:
   - `https://www.googleapis.com/auth/youtube.upload`
6. Click **Authorize APIs**
7. Sign in with your YouTube account
8. In Step 2, click **Exchange authorization code for tokens**
9. Copy the **Refresh token**

#### Step D: Add to Vercel Environment Variables
Go to: https://vercel.com/arcada-agentic-models/agentic-f74cf06e/settings/environment-variables

Add these variables:
- **YOUTUBE_CLIENT_ID**: Your OAuth Client ID
- **YOUTUBE_CLIENT_SECRET**: Your OAuth Client Secret
- **YOUTUBE_REFRESH_TOKEN**: Your refresh token
- **CRON_SECRET**: Any random string (e.g., `my-secret-key-123`)

### 3. Set Up Daily Automation

#### Option A: External Cron Service (Recommended)
Since Vercel has reached its cron limit, use an external service:

**Using cron-job.org:**
1. Go to [cron-job.org](https://cron-job.org) and create account
2. Create new cron job:
   - **URL**: `https://agentic-f74cf06e.vercel.app/api/generate-and-upload`
   - **Schedule**: Daily at 15:30 UTC (9:00 PM IST)
   - **Method**: POST
   - **Headers**: Add `Authorization: Bearer YOUR_CRON_SECRET`
3. Save and activate

**Using EasyCron:**
1. Go to [easycron.com](https://easycron.com)
2. Create new cron job with same settings

**Using GitHub Actions (Free):**
1. In your GitHub repository, create `.github/workflows/daily-upload.yml`:

```yaml
name: Daily Video Upload
on:
  schedule:
    - cron: '30 15 * * *'  # 9:00 PM IST
  workflow_dispatch:  # Manual trigger

jobs:
  generate-video:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Video Generation
        run: |
          curl -X POST https://agentic-f74cf06e.vercel.app/api/generate-and-upload \
            -H "Authorization: Bearer ${{ secrets.CRON_SECRET }}"
```

2. Add `CRON_SECRET` to GitHub Secrets

#### Option B: Manual Trigger
Visit https://agentic-f74cf06e.vercel.app and click "Generate Video Now" button daily.

### 4. Test the System

1. Visit https://agentic-f74cf06e.vercel.app
2. Click **"Generate Video Now (Manual)"**
3. Wait 2-5 minutes for video generation
4. Check your YouTube channel for the uploaded video

## 📊 How It Works

1. **Random Scenario**: System picks from 30+ funny animal scenarios
2. **AI Generation**: Uses Replicate's Zeroscope V2 XL model to create 8-16 second videos
3. **Auto Upload**: Uploads to YouTube with SEO-optimized title and description
4. **Tags Added**: Includes relevant hashtags for discoverability

## 💰 Cost Estimates

- **Replicate**: $0.01-0.10 per video (~$3/month for daily uploads)
- **YouTube API**: Free (10,000 quota units/day, upload = 1,600 units)
- **Vercel**: Free tier (no cron needed with external service)
- **External Cron**: Free tier available on most services

## 🔧 Troubleshooting

### Video Generation Fails
- Check Replicate API key is valid and has credits
- Check Replicate dashboard for API limits

### Upload Fails
- Verify YouTube OAuth credentials are correct
- Check refresh token hasn't expired
- Ensure YouTube channel is enabled for uploads

### Cron Not Running
- Verify external cron service is active
- Check Authorization header matches CRON_SECRET
- Review logs in Vercel dashboard

## 📝 Features

✅ 30+ unique animal scenarios
✅ AI-powered video generation
✅ Automatic YouTube uploads
✅ Daily scheduling support
✅ Manual trigger option
✅ SEO-optimized titles and tags
✅ Web dashboard for monitoring

## 🎬 Example Video Scenarios

- Cat driving a convertible car through city
- Penguin surfing on a giant pizza slice
- Golden retriever skydiving with bacon parachute
- Panda bear DJing at a rave
- Sloth racing a cheetah on rocket skates
- ...and 25 more!

## 🆘 Support

If you need help:
1. Check environment variables are set correctly
2. Review Vercel deployment logs
3. Test API endpoints manually with curl
4. Verify API keys have proper permissions

## 🔗 Useful Links

- **Live App**: https://agentic-f74cf06e.vercel.app
- **Vercel Dashboard**: https://vercel.com/arcada-agentic-models/agentic-f74cf06e
- **Replicate**: https://replicate.com
- **Google Cloud Console**: https://console.cloud.google.com
- **OAuth Playground**: https://developers.google.com/oauthplayground

---

**Ready to go viral with AI-generated animal content!** 🐾🚀
