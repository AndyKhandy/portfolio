export interface BlogPost {
  slug: string;
  title: string;
  date: string;
  summary: string;
  paragraphs: string[];
}

// Posts live in the project, so publishing does not require a database.
export const blogPosts: BlogPost[] = [];
