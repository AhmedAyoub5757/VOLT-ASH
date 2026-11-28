export interface Review {
  author: string;
  rating: number; // 1-5
  text: string;
}

const POOL: Review[] = [
  { author: "J. Marsh", rating: 5, text: "Fit was exactly as described. Held its shape after multiple wears and washes." },
  { author: "T. Udoh", rating: 4, text: "Fabric feels heavier and better-made than the price suggests. Slightly long on me but nothing a tailor can't fix." },
  { author: "R. Castillo", rating: 5, text: "This is the piece I keep reaching for every week. Construction notes on the site were spot on." },
  { author: "L. Okafor", rating: 4, text: "Runs true to size. Shipping took a few days longer than expected but the piece itself is worth it." },
  { author: "S. Bianchi", rating: 5, text: "Better in person than in photos. The stitching detail is really clean." },
  { author: "D. Novak", rating: 4, text: "Solid everyday piece. Would like to see more size range but what's here fits well." },
  { author: "M. Haddad", rating: 5, text: "Ordered based on the fit notes alone and it was accurate. Will be ordering more from this line." },
  { author: "A. Petrova", rating: 4, text: "Good weight to the fabric, didn't expect it to feel this substantial for the price point." },
];

export function getReviewsForProduct(productId: string): Review[] {
  const seed = productId.split("").reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  const start = seed % POOL.length;
  return [POOL[start], POOL[(start + 3) % POOL.length], POOL[(start + 5) % POOL.length]];
}

export function averageRating(reviews: Review[]): number {
  return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
}