import { generateVideoPrompt } from '../../lib/prompts.js';
import { generateVideoAlternative } from '../../lib/videoGenerator.js';
import { uploadToYouTube, generateVideoTitle, generateVideoDescription } from '../../lib/youtubeUploader.js';
import { unlinkSync } from 'fs';

export const config = {
  maxDuration: 300, // 5 minutes max execution time
};

export default async function handler(req, res) {
  // Verify this is a cron job request
  if (req.headers.authorization !== `Bearer ${process.env.CRON_SECRET}`) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  try {
    console.log('Starting video generation process...');

    // Step 1: Generate video prompt
    const { scenario, detailedPrompt } = generateVideoPrompt();
    console.log('Generated scenario:', scenario);

    // Step 2: Generate video
    console.log('Generating video...');
    const videoPath = await generateVideoAlternative(detailedPrompt);
    console.log('Video generated at:', videoPath);

    // Step 3: Upload to YouTube
    console.log('Uploading to YouTube...');
    const title = generateVideoTitle(scenario);
    const description = generateVideoDescription(scenario);

    const uploadResult = await uploadToYouTube(videoPath, title, description);

    // Step 4: Cleanup
    try {
      unlinkSync(videoPath);
      console.log('Temporary video file deleted');
    } catch (cleanupError) {
      console.error('Error deleting temp file:', cleanupError);
    }

    // Step 5: Return success
    console.log('Process completed successfully!');
    return res.status(200).json({
      success: true,
      scenario: scenario,
      videoUrl: uploadResult.url,
      videoId: uploadResult.videoId,
      title: title,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Error in automation process:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
      timestamp: new Date().toISOString()
    });
  }
}
