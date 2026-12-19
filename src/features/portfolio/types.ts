export interface Project {
  title: string;
  category: string;
  /** Screenshot. Na ho to designed placeholder dikhta hai. */
  image?: string;
  placeholder?: "lms" | "tradein";
  alt?: string;
  /** Live link. Private/internal projects ke liye khaali chhorein. */
  href?: string;
  /** Case-study lines: recruiter/client ko screenshot se zyada ye batata hai. */
  summary: string;
  role: string;
  stack: string[];
}
