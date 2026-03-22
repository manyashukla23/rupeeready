import type { PersonaData, SimulatorState, PricingResult } from '@/types'

export const PERSONAS: PersonaData[] = [
  {
    name: 'Priya', role: 'UX designer', city: 'Bangalore, 26',
    emoji: '👩‍💻', bgLight: '#EDE5D4',
    reactions: {
      student:     '"Free tier only. ₹{lo} is already a stretch for a side project."',
      freelancer:  '"₹{mid}/mo? If it saves me 3 hours a week, I can justify that."',
      smb:         '"₹{mid} is fair. But I need UPI — I don\'t use cards for work tools."',
      enterprise:  '"Our design team would use this daily. Send me an INR invoice."',
    },
    sentiment: { student: 'free only', freelancer: 'likely', smb: 'adoptable', enterprise: 'ready' },
  },
  {
    name: 'Rajesh', role: 'SMB owner', city: 'Surat, 41',
    emoji: '👨‍💼', bgLight: '#D9F0E4',
    reactions: {
      student:     '"Not relevant for me — I need business software, not student tools."',
      freelancer:  '"₹{mid}/month? That\'s two client lunches. If it works, done."',
      smb:         '"₹{mid} a month is nothing if it saves me 2 hours a week. Yes."',
      enterprise:  '"My CA needs to approve this. GST invoice in INR, quarterly billing."',
    },
    sentiment: { student: 'wrong segment', freelancer: 'strong fit', smb: 'strong fit', enterprise: 'process-dependent' },
  },
  {
    name: 'Arjun', role: 'Eng. student', city: 'Pune, 21',
    emoji: '🧑‍🎓', bgLight: '#E8E4F5',
    reactions: {
      student:     '"I\'ll use the free version forever. I have ₹0 budget for subscriptions."',
      freelancer:  '"₹{lo} maybe if I get my first client. ₹{mid} is too much right now."',
      smb:         '"Way too expensive for a student side project. Hard no."',
      enterprise:  '"Not remotely relevant to me."',
    },
    sentiment: { student: 'won\'t pay', freelancer: 'unlikely', smb: 'won\'t convert', enterprise: 'n/a' },
  },
  {
    name: 'Meera', role: 'Startup founder', city: 'Mumbai, 34',
    emoji: '👩‍🚀', bgLight: '#F5EDD4',
    reactions: {
      student:     '"I might expense ₹{lo}/mo if the product is sharp. Maybe."',
      freelancer:  '"Annual plan with 30% off? That\'s how you get my credit card."',
      smb:         '"₹{mid}/mo is fine early stage. Can I get a startup discount?"',
      enterprise:  '"If this integrates with our stack, I\'ll get it approved this week."',
    },
    sentiment: { student: 'maybe', freelancer: 'ready to pay', smb: 'ready to pay', enterprise: 'likely' },
  },
  {
    name: 'Vikram', role: 'IT procurement', city: 'Delhi, 45',
    emoji: '👨‍💻', bgLight: '#D4E8F5',
    reactions: {
      student:     '"Not a procurement decision."',
      freelancer:  '"Individual license at ₹{mid}? I\'ll need manager sign-off."',
      smb:         '"Does it bill in INR? Our finance team blocks all USD invoices."',
      enterprise:  '"INR billing + GST invoice = approved immediately. USD = blocked."',
    },
    sentiment: { student: 'n/a', freelancer: 'needs approval', smb: 'billing-blocked', enterprise: 'unblocked with INR' },
  },
]

export function getPersonaReaction(
  persona: PersonaData,
  state: SimulatorState,
  pricing: PricingResult,
): { reaction: string; sentiment: string } {
  const seg = state.segment || 'smb'
  const raw = persona.reactions[seg] ?? persona.reactions.smb
  const reaction = raw
    .replace(/\{lo\}/g,  pricing.lo.toLocaleString('en-IN'))
    .replace(/\{mid\}/g, pricing.mid.toLocaleString('en-IN'))
    .replace(/\{hi\}/g,  pricing.hi.toLocaleString('en-IN'))
  const sentiment = persona.sentiment[seg] ?? 'neutral'
  return { reaction, sentiment }
}

export function sentimentColor(s: string): 'green' | 'amber' | 'red' {
  const sl = s.toLowerCase()
  const good = ['adoptable','strong fit','ready','likely','unblocked','yes']
  const bad  = ["won't",'wrong','n/a','free only','blocked']
  if (good.some(g => sl.includes(g))) return 'green'
  if (bad.some(b => sl.includes(b)))  return 'red'
  return 'amber'
}
