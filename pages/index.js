import { useState } from 'react';
import Head from 'next/head';

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleManualTrigger = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/manual-trigger', {
        method: 'POST',
      });

      const data = await response.json();

      if (data.success) {
        setResult(data);
      } else {
        setError(data.error);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <Head>
        <title>Animal Video Automation</title>
        <meta name="description" content="Automated animal video generator" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main style={styles.main}>
        <h1 style={styles.title}>🐾 Animal Video Automation</h1>

        <div style={styles.card}>
          <p style={styles.description}>
            Automatically generates crazy animal videos and uploads them to YouTube daily at 9PM IST.
          </p>

          <div style={styles.infoBox}>
            <h3>⏰ Schedule</h3>
            <p>Videos are generated and uploaded every day at 9:00 PM IST (3:30 PM UTC)</p>
          </div>

          <div style={styles.infoBox}>
            <h3>🎬 What it does</h3>
            <ul style={styles.list}>
              <li>Generates random funny animal scenarios</li>
              <li>Creates AI-powered video content</li>
              <li>Automatically uploads to YouTube</li>
              <li>Adds titles, descriptions, and tags</li>
            </ul>
          </div>

          <button
            onClick={handleManualTrigger}
            disabled={loading}
            style={{
              ...styles.button,
              ...(loading ? styles.buttonDisabled : {})
            }}
          >
            {loading ? '⏳ Generating Video...' : '🚀 Generate Video Now (Manual)'}
          </button>

          {loading && (
            <div style={styles.loadingBox}>
              <p>⚙️ This may take 2-5 minutes...</p>
              <p>Please don't close this page.</p>
            </div>
          )}

          {result && (
            <div style={styles.successBox}>
              <h3>✅ Success!</h3>
              <p><strong>Scenario:</strong> {result.scenario}</p>
              <p><strong>Title:</strong> {result.title}</p>
              <p><strong>Video ID:</strong> {result.videoId}</p>
              <a href={result.videoUrl} target="_blank" rel="noopener noreferrer" style={styles.link}>
                Watch on YouTube →
              </a>
            </div>
          )}

          {error && (
            <div style={styles.errorBox}>
              <h3>❌ Error</h3>
              <p>{error}</p>
            </div>
          )}
        </div>

        <div style={styles.setupCard}>
          <h2>🔧 Setup Instructions</h2>
          <ol style={styles.setupList}>
            <li>
              <strong>Get API Keys:</strong>
              <ul style={styles.innerList}>
                <li>Replicate API key from <a href="https://replicate.com" target="_blank" rel="noopener noreferrer" style={styles.link}>replicate.com</a></li>
                <li>YouTube OAuth credentials from <a href="https://console.cloud.google.com" target="_blank" rel="noopener noreferrer" style={styles.link}>Google Cloud Console</a></li>
              </ul>
            </li>
            <li>
              <strong>Set Environment Variables in Vercel:</strong>
              <ul style={styles.innerList}>
                <li><code>REPLICATE_API_KEY</code></li>
                <li><code>YOUTUBE_CLIENT_ID</code></li>
                <li><code>YOUTUBE_CLIENT_SECRET</code></li>
                <li><code>YOUTUBE_REFRESH_TOKEN</code></li>
                <li><code>CRON_SECRET</code> (any random string)</li>
              </ul>
            </li>
            <li>
              <strong>Deploy to Vercel:</strong> The cron job will automatically run daily at 9PM IST
            </li>
          </ol>
        </div>
      </main>

      <footer style={styles.footer}>
        <p>Powered by AI | Next.js + Replicate + YouTube API</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    padding: '0 0.5rem',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0f172a',
    color: '#f1f5f9',
  },
  main: {
    padding: '5rem 0',
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    maxWidth: '800px',
    width: '100%',
  },
  title: {
    margin: '0 0 2rem',
    lineHeight: 1.15,
    fontSize: '3rem',
    textAlign: 'center',
  },
  card: {
    margin: '1rem',
    padding: '2rem',
    textAlign: 'left',
    color: '#e2e8f0',
    backgroundColor: '#1e293b',
    borderRadius: '10px',
    width: '100%',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  description: {
    fontSize: '1.2rem',
    lineHeight: 1.5,
    marginBottom: '2rem',
  },
  infoBox: {
    backgroundColor: '#334155',
    padding: '1.5rem',
    borderRadius: '8px',
    marginBottom: '1.5rem',
  },
  list: {
    marginTop: '0.5rem',
    lineHeight: 1.8,
  },
  button: {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '1rem 2rem',
    fontSize: '1.1rem',
    borderRadius: '8px',
    cursor: 'pointer',
    width: '100%',
    marginTop: '1rem',
    fontWeight: 'bold',
  },
  buttonDisabled: {
    backgroundColor: '#64748b',
    cursor: 'not-allowed',
  },
  loadingBox: {
    marginTop: '1.5rem',
    padding: '1rem',
    backgroundColor: '#475569',
    borderRadius: '8px',
    textAlign: 'center',
  },
  successBox: {
    marginTop: '1.5rem',
    padding: '1.5rem',
    backgroundColor: '#166534',
    borderRadius: '8px',
  },
  errorBox: {
    marginTop: '1.5rem',
    padding: '1.5rem',
    backgroundColor: '#991b1b',
    borderRadius: '8px',
  },
  link: {
    color: '#60a5fa',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  setupCard: {
    margin: '2rem 1rem',
    padding: '2rem',
    textAlign: 'left',
    color: '#e2e8f0',
    backgroundColor: '#1e293b',
    borderRadius: '10px',
    width: '100%',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  setupList: {
    lineHeight: 2,
    marginTop: '1rem',
  },
  innerList: {
    marginTop: '0.5rem',
    listStyleType: 'circle',
  },
  footer: {
    width: '100%',
    height: '100px',
    borderTop: '1px solid #334155',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
};
