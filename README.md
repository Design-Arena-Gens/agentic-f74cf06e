# 🐾 Animal Video Automation

Automatically generates crazy animal videos using AI and uploads them to YouTube daily at 9PM IST.

## Features

- 🎬 AI-powered video generation using Replicate
- 🐕 30+ unique animal scenarios
- 📅 Automated daily uploads at 9PM IST
- 🚀 Manual trigger option via web interface
- 📊 Built with Next.js and deployed on Vercel

## How It Works

1. **Generate Scenario**: Selects a random funny animal scenario
2. **Create Video**: Uses AI models (Zeroscope V2 XL) to generate video
3. **Upload to YouTube**: Automatically uploads with title, description, and tags
4. **Schedule**: Vercel Cron runs daily at 9PM IST (3:30 PM UTC)

## Setup

### 1. Get API Keys

#### Replicate API Key
1. Go to [replicate.com](https://replicate.com)
2. Sign up/login
3. Go to Account Settings → API Tokens
4. Copy your API token

#### YouTube API Credentials
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable YouTube Data API v3
4. Create OAuth 2.0 credentials
5. Set authorized redirect URI: `https://developers.google.com/oauthplayground`
6. Go to [OAuth Playground](https://developers.google.com/oauthplayground)
7. Use your Client ID and Secret
8. Authorize YouTube Data API v3 scope: `https://www.googleapis.com/auth/youtube.upload`
9. Get the refresh token

### 2. Deploy to Vercel

```bash
npm install
vercel deploy --prod
```

### 3. Set Environment Variables in Vercel

Go to your Vercel project settings and add:

- `REPLICATE_API_KEY` - Your Replicate API key
- `YOUTUBE_CLIENT_ID` - Your Google OAuth Client ID
- `YOUTUBE_CLIENT_SECRET` - Your Google OAuth Client Secret
- `YOUTUBE_REFRESH_TOKEN` - Your YouTube refresh token
- `CRON_SECRET` - Any random string for security

### 4. Manual Trigger

Visit your deployed app and click "Generate Video Now" to test.

## Cron Schedule

The automation runs daily at:
- **9:00 PM IST** (Indian Standard Time)
- **3:30 PM UTC**

Schedule is configured in `vercel.json`.

## Tech Stack

- **Next.js** - React framework
- **Replicate** - AI video generation
- **YouTube Data API** - Video uploads
- **Vercel** - Hosting and cron jobs

## Video Examples

Each video features:
- Unique animal scenarios (cats, dogs, penguins, etc.)
- Crazy situations (surfing, skydiving, DJing, etc.)
- Cinematic quality with dynamic camera movement
- 8-16 second duration perfect for shorts

## API Endpoints

- `POST /api/manual-trigger` - Manually generate and upload a video
- `POST /api/generate-and-upload` - Cron endpoint (requires auth)

## Cost Considerations

- Replicate API: ~$0.01-0.10 per video generation
- YouTube API: Free (quota limits apply)
- Vercel: Free tier includes cron jobs

## License

MIT
