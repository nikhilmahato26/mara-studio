export const BUSINESS = {
  name: 'MaRa Studio11',
  tagline: 'Nail by MaRa',
  phone: '8056570060',
  phoneDisplay: '+91 80565 70060',
  email: 'marastudio11@gmail.com',
  address: {
    line1: 'No.84, Arulmigu Meenakshi Amman Nagar',
    line2: '3rd Street, Koyambedu',
    line3: 'Chennai – 600107',
  },
  instagram: 'https://instagram.com/marastudio11',
  maps: 'https://www.google.com/maps/search/?api=1&query=Koyambedu+Chennai+600107',
}

const waNumber = '918056570060'
export const waLink = (msg: string) =>
  `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`

export const WHATSAPP = {
  book: waLink(
    "Hello MaRa Studio11 💅 I'd love to book a nail appointment. Could you share available slots?",
  ),
  combo: waLink(
    "Hi MaRa Studio11! I'm interested in the ₹1999 Combo Offer (Nail Extension + Nail Art + Gel Polish). Please share details.",
  ),
  general: waLink('Hello MaRa Studio11 💖 I have a question about your services.'),
}

// Curated luxury nail / beauty photography (Unsplash)
export const IMG = {
  heroMain:
    'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=900&q=80',
  heroAlt:
    'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=800&q=80',
  owner:
    'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=700&q=80',
  gallery: [
    'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1583001809873-a128495da465?auto=format&fit=crop&w=700&q=80',
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80',
  ],
  inspiration: [
    'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1519751138087-5bf79df62d5b?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1600948836101-f9ffda59d250?auto=format&fit=crop&w=800&q=80',
    'https://images.unsplash.com/photo-1571875257727-256c39da42af?auto=format&fit=crop&w=800&q=80',
  ],
}
