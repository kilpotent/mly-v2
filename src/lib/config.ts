/* Same contact details and back-ends as the live mlydesign.gr site. */

export const CONTACT = {
  email: "mlydsg@hotmail.com",
  phone: "+30 698 738 7416",
  instagram: "https://www.instagram.com/maria.lymperi",
  facebook: "https://www.facebook.com/profile.php?id=61584868597929",
};

/** Contact form → forwards submissions to mlydsg@hotmail.com. */
export const FORMSPREE_ENDPOINT = "https://formspree.io/f/mljdqawe";

/** Reviews table (public, publishable key — rows need approval before they show). */
export const SUPABASE_URL = "https://fryjgcdjunpqbsspfihz.supabase.co";
export const SUPABASE_KEY = "sb_publishable_JpAGhkX4XE5leelqetCn7Q_W2VUNk75";

/** Data files ship with relative paths ("images/x.jpg", "./site-images/x.jpg");
 *  make them root-absolute so they resolve the same on every route. */
export function asset(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith("/")) return path;
  return "/" + path.replace(/^\.\//, "");
}
