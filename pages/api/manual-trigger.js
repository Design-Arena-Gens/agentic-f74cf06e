import { generateVideoPrompt } from '../../lib/prompts.js';
import { generateVideoAlternative } from '../../lib/videoGenerator.js';
import { uploadToYouTube, generateVideoTitle, generateVideoDescription } from '../../lib/youtubeUploader.js';
import { unlinkSync } from 'fs';

export const config = {
  maxDuration: 300,
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    console.log('Manual trigger initiated...');

    const { scenario, detailedPrompt } = generateVideoPrompt();
    console.log('Generated scenario:', scenario);

    const videoPath = await generateVideoAlternative(detailedPrompt);
    console.log('Video generated at:', videoPath);

    const title = generateVideoTitle(scenario);
    const description = generateVideoDescription(scenario);

    const uploadResult = await uploadToYouTube(videoPath, title, description);

    try {
      unlinkSync(videoPath);
    } catch (cleanupError) {
      console.error('Error deleting temp file:', cleanupError);
    }

    return res.status(200).json({
      success: true,
      scenario: scenario,
      videoUrl: uploadResult.url,
      videoId: uploadResult.videoId,
      title: title,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error in manual trigger:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
}
