import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

/**
 * Fetches all portfolio content from Supabase in parallel.
 * Returns { personalInfo, skills, projects, socialLinks, loading, error }
 */
export function usePortfolioData() {
  const [data, setData] = useState({
    personalInfo: null,
    skills: [],
    projects: [],
    socialLinks: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchAll() {
      try {
        const [
          { data: personalRows, error: personalErr },
          { data: skillRows, error: skillsErr },
          { data: projectRows, error: projectsErr },
          { data: socialRows, error: socialErr },
        ] = await Promise.all([
          supabase.from("personal_info").select("*").maybeSingle(),
          supabase.from("skills").select("*").order("category").order("name"),
          supabase.from("projects").select("*").order("sort_order"),
          supabase.from("social_links").select("*").order("sort_order"),
        ]);

        const firstErr = personalErr || skillsErr || projectsErr || socialErr;
        if (firstErr) throw firstErr;

        setData({
          personalInfo: personalRows,
          skills: skillRows ?? [],
          projects: projectRows ?? [],
          socialLinks: socialRows ?? [],
        });
      } catch (err) {
        console.error("[usePortfolioData] fetch error:", err);
        setError(err);
      } finally {
        setLoading(false);
      }
    }

    fetchAll();
  }, []);

  return { ...data, loading, error };
}
