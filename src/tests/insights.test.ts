import { describe, expect, it } from "vitest";
import { getAllInsights, getInsightBySlug } from "@/lib/insights";

describe("MDX insights loader", () => {
  it("loads bilingual FR and EN articles with reading time", () => {
    const frPosts = getAllInsights("fr");
    const enPosts = getAllInsights("en");

    expect(frPosts.length).toBeGreaterThanOrEqual(3);
    expect(enPosts.length).toBeGreaterThanOrEqual(3);
    expect(frPosts[0]?.readingMinutes).toBeGreaterThanOrEqual(1);
  });

  it("retrieves a specific article by slug", () => {
    const post = getInsightBySlug("fr", "paie-levier-strategique-comex");
    expect(post).toBeDefined();
    expect(post?.title).toContain("levier stratégique");
  });
});
