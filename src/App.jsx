import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

function App() {
  const [latestJob, setLatestJob] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLatestJob();
  }, []);

  async function fetchLatestJob() {
    try {
      const res = await fetch('/api/jobs/latest');
      const job = await res.json();
      setLatestJob(job);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  if (loading) return <div className="p-8">Loading today’s opportunity...</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">CivilInfoPath.net</h1>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-blue-600 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold">Career Growth for Civil Engineers</h2>
          <p className="mt-4 text-xl">Paths • Projects • Mentorship</p>
        </div>
      </section>

      {/* Featured Job */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">🎯 Today’s Featured Job</h2>
          
          {latestJob ? (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-bold text-gray-800">{latestJob.title}</h3>
              <p className="text-gray-600 mt-2">
                {latestJob.company} • {latestJob.location} • {latestJob.salary}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Posted: {new Date(latestJob.posted_date).toLocaleDateString('en-IN')}
              </p>
              <p className="mt-4 text-gray-700 whitespace-pre-line">{latestJob.description}</p>
              <a
                href={latestJob.apply_link}
                target="_blank"
                rel="noreferrer"
                className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
              >
                Apply Now →
              </a>
            </div>
          ) : (
            <p className="text-center text-gray-500">No jobs available today. Check back tomorrow!</p>
          )}
        </div>
      </section>

      {/* Admin Button (for demo — add auth later) */}
      <div className="text-center py-8">
        <a
          href="/admin"
          className="px-6 py-3 bg-green-600 text-white rounded hover:bg-green-700"
        >
          ➕ Add New Job (Admin)
        </a>
      </div>
    </div>
  );
}

export default App;