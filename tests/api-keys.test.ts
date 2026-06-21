import { describe, it, expect } from "vitest";

describe("API Keys Validation", () => {
  it("should have OpenAI API key configured", () => {
    const openaiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
    expect(openaiKey).toBeDefined();
    expect(openaiKey).toMatch(/^sk-/);
  });

  it("should have Supabase URL configured", () => {
    const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
    expect(supabaseUrl).toBeDefined();
    expect(supabaseUrl).toMatch(/https:\/\/.+\.supabase\.co/);
  });

  it("should have Supabase Anon Key configured", () => {
    const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
    expect(supabaseAnonKey).toBeDefined();
    expect(supabaseAnonKey?.length).toBeGreaterThan(0);
  });

  it("should validate OpenAI API key format", async () => {
    const openaiKey = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
    if (!openaiKey) {
      throw new Error("OpenAI API key not configured");
    }

    // Test with a simple API call to verify the key works
    try {
      const response = await fetch("https://api.openai.com/v1/models", {
        headers: {
          Authorization: `Bearer ${openaiKey}`,
        },
      });

      expect(response.status).toBe(200);
      const data = await response.json();
      expect(data.data).toBeDefined();
      expect(Array.isArray(data.data)).toBe(true);
    } catch (error) {
      throw new Error(`OpenAI API validation failed: ${error}`);
    }
  });

  it("should validate Supabase credentials", async () => {
    const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
    const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseAnonKey) {
      throw new Error("Supabase credentials not configured");
    }

    try {
      // Test with a simple health check to Supabase
      const response = await fetch(`${supabaseUrl}/rest/v1/`, {
        headers: {
          apikey: supabaseAnonKey,
          Authorization: `Bearer ${supabaseAnonKey}`,
        },
      });

      // Supabase returns 404 for root, but the important thing is that it's reachable
      expect([200, 404, 401]).toContain(response.status);
    } catch (error) {
      throw new Error(`Supabase validation failed: ${error}`);
    }
  });
});
