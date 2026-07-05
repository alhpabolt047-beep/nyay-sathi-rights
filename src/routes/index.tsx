import { createFileRoute } from '@tanstack/react-router'
import {
  Accessibility,
  Baby,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardCopy,
  FilePenLine,
  HandHeart,
  Home,
  Languages,
  MapPin,
  MessageCircle,
  Phone,
  Scale,
  Search,
  Send,
  Shield,
  ShieldCheck,
  ShoppingCart,
  Siren,
  Users,
  Venus,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import type { FormEvent, KeyboardEvent } from 'react'

export const Route = createFileRoute('/')({
  component: NyaySathiApp,
})

type Lang = 'en' | 'hi'
type Page = 'home' | 'rights' | 'chat' | 'complaint' | 'help' | 'emergency' | 'forum'
type IconName =
  | 'police'
  | 'women'
  | 'work'
  | 'consumer'
  | 'housing'
  | 'rti'
  | 'disability'
  | 'senior'
  | 'child'
  | 'legal'

type Article = {
  title: string
  law: string
  body: string
  steps: string[]
}

type RightsCategory = {
  category: string
  icon: IconName
  articles: Article[]
}

type ForumPost = {
  id: number
  category: string
  question: string
  answers: string[]
  timestamp: number
}

const iconMap = {
  police: Shield,
  women: Venus,
  work: BriefcaseBusiness,
  consumer: ShoppingCart,
  housing: Home,
  rti: FilePenLine,
  disability: Accessibility,
  senior: ShieldCheck,
  child: Baby,
  legal: Scale,
}

const navItems: { page: Page; label: string; icon: typeof Home }[] = [
  { page: 'home', label: 'Home', icon: Home },
  { page: 'rights', label: 'Rights', icon: BookOpen },
  { page: 'chat', label: 'Ask AI', icon: MessageCircle },
  { page: 'complaint', label: 'Complaint', icon: FilePenLine },
  { page: 'help', label: 'Help Near Me', icon: MapPin },
  { page: 'emergency', label: 'Helplines', icon: Phone },
  { page: 'forum', label: 'Community', icon: Users },
]

const rightsData: Record<Lang, RightsCategory[]> = {
  en: [
    {
      category: 'Police & Arrest',
      icon: 'police',
      articles: [
        {
          title: 'What to do if the police stop you',
          law: 'Article 22, CrPC',
          body: 'The police cannot detain you without a valid reason. You have the right to know why you are being stopped. If arrested, you have the right to remain silent, the right to a lawyer, and the right to be produced before a magistrate within 24 hours.',
          steps: [
            "Stay calm and polite. Ask for the officer's name and badge number.",
            'Ask why you are being stopped.',
            'Call a family member or friend.',
            'Do not sign blank papers or documents.',
            'If arrested, ask for a lawyer immediately.',
          ],
        },
        {
          title: 'Rights during a police search',
          law: 'Section 47, CrPC',
          body: 'Police can search you or your home with a warrant, or in limited urgent situations where evidence may be destroyed. You have the right to witness the search.',
          steps: [
            'Ask to see the search warrant.',
            'Insist on having witnesses present during the search.',
            'Note the time, place, officers present, and items seized.',
          ],
        },
      ],
    },
    {
      category: "Women's Safety",
      icon: 'women',
      articles: [
        {
          title: 'Protection from domestic violence',
          law: 'Protection of Women from Domestic Violence Act, 2005',
          body: 'If you face physical, emotional, sexual, or economic abuse from a family member, you can seek protection orders, residence orders, and financial relief.',
          steps: [
            "Call the Women's Helpline at 181.",
            'File a complaint with the local Protection Officer.',
            'Approach the police or a magistrate.',
            'Ask for free legal aid if you need support.',
          ],
        },
        {
          title: 'Protection from workplace harassment',
          law: 'POSH Act, 2013',
          body: 'Every woman has the right to a safe workplace. If you face sexual harassment, you can file a complaint with the Internal Complaints Committee or Local Complaints Committee.',
          steps: [
            'Report to your ICC or Local Complaints Committee.',
            'Keep written records of dates, messages, and witnesses.',
            'You can also file a police complaint.',
          ],
        },
      ],
    },
    {
      category: 'Workplace & Labour',
      icon: 'work',
      articles: [
        {
          title: 'Minimum wages and timely payment',
          law: 'Minimum Wages Act, 1948',
          body: 'Every worker has the right to receive at least the minimum wage set by the government for their job. Wages must be paid on time.',
          steps: [
            'Check the minimum wage for your category in your state.',
            'Approach the Labour Officer or Labour Commissioner.',
            'Keep attendance records, payslips, messages, and contracts.',
          ],
        },
        {
          title: 'Right to form unions',
          law: 'Trade Unions Act, 1926',
          body: 'Workers have the right to form trade unions and bargain collectively for better wages and working conditions.',
          steps: [
            'Contact a trade union in your area.',
            'Register a union with the Registrar of Trade Unions.',
            'Participate only in lawful collective action.',
          ],
        },
      ],
    },
    {
      category: 'Consumer Issues',
      icon: 'consumer',
      articles: [
        {
          title: 'Rights of a consumer',
          law: 'Consumer Protection Act, 2019',
          body: 'Consumers have rights to safety, information, choice, and redressal. If a product is defective or a service is unfair, you can complain.',
          steps: [
            'First contact the seller or company in writing.',
            'Call the National Consumer Helpline at 1915.',
            'File before the Consumer Disputes Redressal Commission if unresolved.',
          ],
        },
      ],
    },
    {
      category: 'Tenant & Housing',
      icon: 'housing',
      articles: [
        {
          title: 'Rights of a tenant',
          law: 'Rent Control Acts, state-specific',
          body: 'Tenants have the right to a habitable home, protection from unfair eviction, and due process before eviction.',
          steps: [
            "Read your agreement and your state's rent law.",
            'Keep rent receipts and written communication.',
            'Approach the Rent Controller or police if threatened.',
          ],
        },
      ],
    },
    {
      category: 'Right to Information',
      icon: 'rti',
      articles: [
        {
          title: 'How to use RTI to get information',
          law: 'Right to Information Act, 2005',
          body: 'Any citizen can request information from a public authority. You do not need to give a reason for asking.',
          steps: [
            'Write to the Public Information Officer of the department.',
            'Pay the prescribed fee, if applicable.',
            'If there is no response within 30 days, file a first appeal.',
          ],
        },
      ],
    },
    {
      category: 'Disability Rights',
      icon: 'disability',
      articles: [
        {
          title: 'Rights of persons with disabilities',
          law: 'Rights of Persons with Disabilities Act, 2016',
          body: 'Persons with disabilities have rights to equal opportunity, accessibility, and protection from discrimination.',
          steps: [
            'Report denial of access to the State Commissioner for Persons with Disabilities.',
            'Document the denial with photos, letters, or witnesses.',
            'Ask for reasonable accommodation in education and employment.',
          ],
        },
      ],
    },
    {
      category: 'Senior Citizens',
      icon: 'senior',
      articles: [
        {
          title: 'Protection and welfare of senior citizens',
          law: 'Maintenance and Welfare of Parents and Senior Citizens Act, 2007',
          body: 'Senior citizens can seek maintenance from children and have the right to live with dignity and safety.',
          steps: [
            'Approach the Maintenance Tribunal if children do not support you.',
            'Call the Senior Citizen Helpline at 14567.',
            'File a police complaint in cases of abuse or abandonment.',
          ],
        },
      ],
    },
    {
      category: "Children's Rights",
      icon: 'child',
      articles: [
        {
          title: 'Rights of children',
          law: 'JJ Act, 2015 and RTE Act, 2009',
          body: 'Every child has the right to education, protection from exploitation, and a safe environment. Child labour is prohibited.',
          steps: [
            'Call Child Helpline 1098 for abuse, exploitation, or child labour.',
            'Contact the Child Welfare Committee.',
            'Ensure school enrollment under the Right to Education Act.',
          ],
        },
      ],
    },
  ],
  hi: [
    {
      category: 'पुलिस और गिरफ्तारी',
      icon: 'police',
      articles: [
        {
          title: 'अगर पुलिस आपको रोके तो क्या करें',
          law: 'अनुच्छेद 22, दंड प्रक्रिया संहिता',
          body: 'पुलिस बिना वैध कारण के आपको हिरासत में नहीं ले सकती। आपको यह जानने का अधिकार है कि आपको क्यों रोका जा रहा है। गिरफ्तारी पर आपको चुप रहने, वकील लेने, और 24 घंटे में मजिस्ट्रेट के सामने पेश होने का अधिकार है।',
          steps: [
            'शांत और विनम्र रहें। अधिकारी का नाम और बैज नंबर पूछें।',
            'पूछें कि आपको क्यों रोका जा रहा है।',
            'परिवार या मित्र को फोन करें।',
            'खाली कागज या दस्तावेज पर हस्ताक्षर न करें।',
            'गिरफ्तारी पर तुरंत वकील मांगें।',
          ],
        },
        {
          title: 'पुलिस तलाशी के दौरान अधिकार',
          law: 'धारा 47, दंड प्रक्रिया संहिता',
          body: 'पुलिस वारंट के साथ या सीमित जरूरी स्थितियों में तलाशी ले सकती है। आपको तलाशी का गवाह होने और विवरण नोट करने का अधिकार है।',
          steps: [
            'खोज वारंट देखने के लिए कहें।',
            'तलाशी के दौरान गवाह की उपस्थिति पर जोर दें।',
            'समय, स्थान, अधिकारी और जब्त वस्तुएं नोट करें।',
          ],
        },
      ],
    },
    {
      category: 'महिला सुरक्षा',
      icon: 'women',
      articles: [
        {
          title: 'घरेलू हिंसा से संरक्षण',
          law: 'घरेलू हिंसा से महिलाओं का संरक्षण अधिनियम, 2005',
          body: 'परिवार में शारीरिक, भावनात्मक, यौन या आर्थिक उत्पीड़न होने पर आप संरक्षण आदेश, निवास आदेश और आर्थिक राहत मांग सकती हैं।',
          steps: [
            'महिला हेल्पलाइन 181 पर कॉल करें।',
            'स्थानीय संरक्षण अधिकारी के पास शिकायत दर्ज करें।',
            'पुलिस या मजिस्ट्रेट के पास भी जा सकती हैं।',
            'जरूरत हो तो मुफ्त कानूनी सहायता मांगें।',
          ],
        },
        {
          title: 'कार्यस्थल पर उत्पीड़न से संरक्षण',
          law: 'POSH अधिनियम, 2013',
          body: 'हर महिला को सुरक्षित कार्यस्थल का अधिकार है। यौन उत्पीड़न होने पर ICC या स्थानीय शिकायत समिति में शिकायत की जा सकती है।',
          steps: [
            'अपनी ICC या स्थानीय शिकायत समिति को रिपोर्ट करें।',
            'तारीख, संदेश और गवाहों का रिकॉर्ड रखें।',
            'आप पुलिस शिकायत भी दर्ज कर सकती हैं।',
          ],
        },
      ],
    },
    {
      category: 'काम और श्रम',
      icon: 'work',
      articles: [
        {
          title: 'न्यूनतम मजदूरी और समय पर भुगतान',
          law: 'न्यूनतम मजदूरी अधिनियम, 1948',
          body: 'हर श्रमिक को सरकार द्वारा तय न्यूनतम मजदूरी और समय पर भुगतान पाने का अधिकार है।',
          steps: [
            'अपने राज्य में अपनी श्रेणी की न्यूनतम मजदूरी जांचें।',
            'श्रम अधिकारी या श्रम आयुक्त से संपर्क करें।',
            'उपस्थिति, वेतन पर्ची, संदेश और अनुबंध संभालकर रखें।',
          ],
        },
      ],
    },
    {
      category: 'उपभोक्ता मुद्दे',
      icon: 'consumer',
      articles: [
        {
          title: 'उपभोक्ता के अधिकार',
          law: 'उपभोक्ता संरक्षण अधिनियम, 2019',
          body: 'उपभोक्ता को सुरक्षा, जानकारी, विकल्प और निवारण का अधिकार है। खराब उत्पाद या अनुचित सेवा पर शिकायत की जा सकती है।',
          steps: [
            'पहले विक्रेता या कंपनी से लिखित संपर्क करें।',
            'राष्ट्रीय उपभोक्ता हेल्पलाइन 1915 पर कॉल करें।',
            'समाधान न होने पर उपभोक्ता आयोग में शिकायत करें।',
          ],
        },
      ],
    },
    {
      category: 'किरायेदार और आवास',
      icon: 'housing',
      articles: [
        {
          title: 'किरायेदार के अधिकार',
          law: 'किराया नियंत्रण अधिनियम, राज्य-विशिष्ट',
          body: 'किरायेदारों को रहने योग्य घर, अनुचित बेदखली से सुरक्षा और उचित प्रक्रिया का अधिकार है।',
          steps: [
            'अपना किराया अनुबंध और राज्य का कानून पढ़ें।',
            'किराए की रसीद और लिखित बातचीत सुरक्षित रखें।',
            'धमकी या उत्पीड़न पर किराया नियंत्रक या पुलिस से संपर्क करें।',
          ],
        },
      ],
    },
    {
      category: 'सूचना का अधिकार',
      icon: 'rti',
      articles: [
        {
          title: 'RTI का उपयोग कैसे करें',
          law: 'सूचना का अधिकार अधिनियम, 2005',
          body: 'कोई भी नागरिक सार्वजनिक प्राधिकरण से जानकारी मांग सकता है। कारण बताने की जरूरत नहीं है।',
          steps: [
            'विभाग के लोक सूचना अधिकारी को आवेदन लिखें।',
            'निर्धारित शुल्क, यदि लागू हो, जमा करें।',
            '30 दिनों में जवाब न मिले तो पहली अपील करें।',
          ],
        },
      ],
    },
    {
      category: 'विकलांगता अधिकार',
      icon: 'disability',
      articles: [
        {
          title: 'विकलांग व्यक्तियों के अधिकार',
          law: 'विकलांग व्यक्तियों का अधिकार अधिनियम, 2016',
          body: 'विकलांग व्यक्तियों को समान अवसर, सुगम्यता और भेदभाव से सुरक्षा का अधिकार है।',
          steps: [
            'सुगम्यता से इनकार पर राज्य आयुक्त के पास शिकायत करें।',
            'फोटो, पत्र या गवाहों के साथ रिकॉर्ड रखें।',
            'शिक्षा और रोजगार में उचित सुविधा मांगें।',
          ],
        },
      ],
    },
    {
      category: 'वरिष्ठ नागरिक',
      icon: 'senior',
      articles: [
        {
          title: 'वरिष्ठ नागरिकों का संरक्षण',
          law: 'माता-पिता और वरिष्ठ नागरिक अधिनियम, 2007',
          body: 'वरिष्ठ नागरिक बच्चों से भरण-पोषण मांग सकते हैं और सम्मान व सुरक्षा के साथ जीने का अधिकार रखते हैं।',
          steps: [
            'सहायता न मिलने पर भरण-पोषण न्यायाधिकरण जाएं।',
            'वरिष्ठ नागरिक हेल्पलाइन 14567 पर कॉल करें।',
            'उत्पीड़न या त्याग पर पुलिस शिकायत करें।',
          ],
        },
      ],
    },
    {
      category: 'बच्चों के अधिकार',
      icon: 'child',
      articles: [
        {
          title: 'बच्चों के अधिकार',
          law: 'JJ अधिनियम, 2015 और RTE अधिनियम, 2009',
          body: 'हर बच्चे को शिक्षा, शोषण से सुरक्षा और सुरक्षित वातावरण का अधिकार है। बाल श्रम प्रतिबंधित है।',
          steps: [
            'बाल श्रम या शोषण दिखे तो 1098 पर कॉल करें।',
            'बाल कल्याण समिति से संपर्क करें।',
            'RTE के तहत स्कूल में नामांकन सुनिश्चित करें।',
          ],
        },
      ],
    },
  ],
}

const helplines = [
  { name: 'District Legal Services Authority', category: 'legal', phone: '1800-222-222', state: 'All India', city: 'Multiple', address: 'District Court Complex' },
  { name: "Women's Helpline", category: 'women', phone: '181', state: 'All India', city: 'All', address: 'Nationwide' },
  { name: 'Child Helpline', category: 'child', phone: '1098', state: 'All India', city: 'All', address: 'Nationwide' },
  { name: 'Senior Citizen Helpline', category: 'senior', phone: '14567', state: 'All India', city: 'All', address: 'Nationwide' },
  { name: 'National Consumer Helpline', category: 'consumer', phone: '1915', state: 'All India', city: 'All', address: 'Nationwide' },
  { name: 'NALSA Free Legal Aid', category: 'legal', phone: '15100', state: 'All India', city: 'All', address: 'Legal Services Authority network' },
  { name: 'Women in Distress Helpline', category: 'women', phone: '1091', state: 'All India', city: 'All', address: 'Nationwide' },
  { name: 'Labour Commissioner Office', category: 'labour', phone: '155214', state: 'All India', city: 'State HQ', address: 'State labour department' },
]

const emergency = [
  { name: "Women's Helpline", number: '181', icon: Venus },
  { name: 'Police Emergency', number: '100 / 112', icon: Shield },
  { name: 'Child Helpline', number: '1098', icon: Baby },
  { name: 'Senior Citizen', number: '14567', icon: ShieldCheck },
  { name: 'NALSA Legal Aid', number: '15100', icon: Scale },
  { name: 'Ambulance', number: '108', icon: Siren },
]

const aiKnowledge = [
  {
    keywords: ['police', 'stop', 'arrest', 'detain', 'fir', 'थाना', 'पुलिस', 'गिरफ्तार'],
    response: 'If the police stop or arrest you, stay calm, ask the reason, note the officer details, and ask for a lawyer if detained. You should be produced before a magistrate within 24 hours. Call 100 or 112 if you are in danger.',
  },
  {
    keywords: ['woman', 'harass', 'domestic', 'abuse', 'dowry', 'महिला', 'हिंसा', 'दहेज'],
    response: "For domestic violence or harassment, call 181, contact the Protection Officer, and preserve messages, photos, medical records, or witnesses. For workplace harassment, approach the ICC or Local Complaints Committee.",
  },
  {
    keywords: ['salary', 'wage', 'labour', 'employer', 'employee', 'वेतन', 'मजदूरी', 'काम'],
    response: 'For unpaid wages or unsafe work, collect payslips, attendance records, contracts, and messages. Approach the Labour Officer or Labour Commissioner and ask about wage recovery options.',
  },
  {
    keywords: ['consumer', 'defective', 'refund', 'cheat', 'service', 'उपभोक्ता', 'रिफंड'],
    response: 'For a defective product or unfair service, first complain to the seller in writing. If unresolved, call 1915 or approach the Consumer Disputes Redressal Commission with bills and proof.',
  },
  {
    keywords: ['tenant', 'rent', 'landlord', 'evict', 'किराया', 'मकान'],
    response: 'For tenant issues, preserve the rent agreement, receipts, and written messages. Landlords generally must follow due process. Approach the Rent Controller or police if threatened.',
  },
  {
    keywords: ['rti', 'information', 'government', 'document', 'सूचना', 'सरकारी'],
    response: 'For RTI, write a simple request to the Public Information Officer, pay the prescribed fee if required, and file a first appeal if there is no response within 30 days.',
  },
]

const wizardConfigs = {
  rti: {
    title: 'RTI Application',
    steps: [
      { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Enter your full name' },
      { label: 'Your Address', key: 'address', type: 'text', placeholder: 'Enter your address' },
      { label: 'Department / Officer', key: 'department', type: 'text', placeholder: 'Name of department or PIO' },
      { label: 'What information do you want?', key: 'info', type: 'textarea', placeholder: 'Describe the information you are seeking' },
    ],
    generate: (d: Record<string, string>) => `To,
The Public Information Officer,
${d.department || '[Department Name]'}

Subject: Application for information under RTI Act, 2005

Sir/Madam,

I, ${d.name || '[Your Name]'}, residing at ${d.address || '[Your Address]'}, request the following information under the Right to Information Act, 2005:

${d.info || '[Describe your query here]'}

I am willing to pay the prescribed fee. Please provide the information within 30 days as per the Act.

Yours faithfully,
${d.name || '[Your Name]'}
${d.address || '[Your Address]'}
Date: ${new Date().toLocaleDateString()}`,
  },
  consumer: {
    title: 'Consumer Complaint',
    steps: [
      { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Enter your full name' },
      { label: 'Your Address', key: 'address', type: 'text', placeholder: 'Enter your address' },
      { label: 'Seller / Company', key: 'seller', type: 'text', placeholder: 'Name of seller or company' },
      { label: 'Product / Service', key: 'product', type: 'text', placeholder: 'What did you buy or use?' },
      { label: 'Complaint Details', key: 'details', type: 'textarea', placeholder: 'Describe the problem in detail' },
    ],
    generate: (d: Record<string, string>) => `To,
The Consumer Disputes Redressal Commission,
[Your State / District]

Subject: Consumer complaint against ${d.seller || '[Seller Name]'}

Sir/Madam,

I, ${d.name || '[Your Name]'}, residing at ${d.address || '[Your Address]'}, file this complaint against ${d.seller || '[Seller Name]'} regarding ${d.product || '[Product/Service]'}.

Details of the issue:
${d.details || '[Describe the problem here]'}

I request refund, replacement, compensation, and appropriate action under consumer law.

Yours faithfully,
${d.name || '[Your Name]'}
${d.address || '[Your Address]'}
Date: ${new Date().toLocaleDateString()}`,
  },
  police: {
    title: 'Police Complaint',
    steps: [
      { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Enter your full name' },
      { label: 'Your Address', key: 'address', type: 'text', placeholder: 'Enter your address' },
      { label: 'Your Phone Number', key: 'phone', type: 'text', placeholder: 'Your contact number' },
      { label: 'Complaint Details', key: 'details', type: 'textarea', placeholder: 'Describe who, when, where, and what happened' },
    ],
    generate: (d: Record<string, string>) => `To,
The Station House Officer,
[Police Station Name]

Subject: Complaint regarding an incident

Sir/Madam,

I, ${d.name || '[Your Name]'}, residing at ${d.address || '[Your Address]'}, phone ${d.phone || '[Phone]'}, wish to lodge a complaint regarding the following incident:

${d.details || '[Provide full details of the incident]'}

I request you to register my complaint and take appropriate legal action.

Yours faithfully,
${d.name || '[Your Name]'}
${d.address || '[Your Address]'}
Phone: ${d.phone || '[Phone]'}
Date: ${new Date().toLocaleDateString()}`,
  },
  labour: {
    title: 'Labour Complaint',
    steps: [
      { label: 'Your Name', key: 'name', type: 'text', placeholder: 'Enter your full name' },
      { label: 'Your Address', key: 'address', type: 'text', placeholder: 'Enter your address' },
      { label: 'Employer / Company', key: 'employer', type: 'text', placeholder: 'Name of your employer' },
      { label: 'Complaint Details', key: 'details', type: 'textarea', placeholder: 'Describe unpaid wages, unsafe work, or other issue' },
    ],
    generate: (d: Record<string, string>) => `To,
The Labour Officer / Labour Commissioner,
[Your District / State]

Subject: Complaint regarding labour issues at ${d.employer || '[Employer Name]'}

Sir/Madam,

I, ${d.name || '[Your Name]'}, residing at ${d.address || '[Your Address]'}, work at ${d.employer || '[Employer Name]'}. I wish to bring the following issue to your notice:

${d.details || '[Describe the labour issue in detail]'}

I request intervention and necessary action under relevant labour laws.

Yours faithfully,
${d.name || '[Your Name]'}
${d.address || '[Your Address]'}
Date: ${new Date().toLocaleDateString()}`,
  },
}

function NyaySathiApp() {
  const [lang, setLang] = useState<Lang>('hi')
  const [page, setPage] = useState<Page>('home')
  const [category, setCategory] = useState<string | null>(null)
  const [toast, setToast] = useState('')
  const [chatInput, setChatInput] = useState('')
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      text: "Namaste. Tell me what happened, and I'll suggest relevant rights and next steps.",
    },
  ])
  const [helpSearch, setHelpSearch] = useState('')
  const [helpCategory, setHelpCategory] = useState('all')
  const [wizardType, setWizardType] = useState<keyof typeof wizardConfigs | null>(null)
  const [wizardStep, setWizardStep] = useState(0)
  const [wizardData, setWizardData] = useState<Record<string, string>>({})
  const [forumCategory, setForumCategory] = useState('general')
  const [forumQuestion, setForumQuestion] = useState('')
  const [forumPosts, setForumPosts] = useState<ForumPost[]>([])

  const label = (english: string, hindi: string) => (lang === 'en' ? english : hindi)

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem('nyaySathi_forum')
      if (stored) {
        const parsed = JSON.parse(stored)
        if (Array.isArray(parsed)) {
          setForumPosts(parsed)
          return
        }
      }
    } catch {
      window.localStorage.removeItem('nyaySathi_forum')
    }
    setForumPosts([
      {
        id: 1,
        category: 'police',
        question: 'Police stopped me and asked for my ID. I was just walking. Is that legal?',
        answers: ['Police may ask questions, but detention needs a lawful reason. Ask for the officer name, stay calm, and call legal aid if needed.'],
        timestamp: Date.now() - 86400000,
      },
      {
        id: 2,
        category: 'labour',
        question: 'My boss has not paid me for 3 months. What can I do?',
        answers: ['Collect proof of work and approach the Labour Officer in your district. A legal aid clinic can help draft the complaint.'],
        timestamp: Date.now() - 172800000,
      },
    ])
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(''), 2800)
    return () => window.clearTimeout(timer)
  }, [toast])

  const rights = rightsData[lang]
  const visibleRights = category ? rights.filter((item) => item.category === category) : rights

  const filteredHelp = useMemo(() => {
    const query = helpSearch.trim().toLowerCase()
    return helplines.filter((item) => {
      const matchesQuery =
        !query ||
        [item.name, item.city, item.state, item.address].some((value) =>
          value.toLowerCase().includes(query),
        )
      const matchesCategory = helpCategory === 'all' || item.category === helpCategory
      return matchesQuery && matchesCategory
    })
  }, [helpCategory, helpSearch])

  const activeWizard = wizardType ? wizardConfigs[wizardType] : null
  const currentWizardField = activeWizard?.steps[wizardStep]
  const generatedLetter =
    activeWizard && wizardStep >= activeWizard.steps.length
      ? activeWizard.generate(wizardData)
      : ''

  function navigate(next: Page) {
    setPage(next)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function showToast(message: string) {
    setToast(message)
  }

  function sendChat() {
    const text = chatInput.trim()
    if (!text) return
    const lower = text.toLowerCase()
    const match = aiKnowledge.find((item) => item.keywords.some((keyword) => lower.includes(keyword)))
    const response =
      match?.response ||
      'Thank you for sharing your situation. Please contact your District Legal Services Authority or a qualified lawyer for specific advice. If there is immediate danger, call 112.'
    setMessages((items) => [
      ...items,
      { role: 'user', text },
      { role: 'bot', text: response },
    ])
    setChatInput('')
  }

  function handleWizardNext(event: FormEvent) {
    event.preventDefault()
    if (!currentWizardField) return
    const value = wizardData[currentWizardField.key]?.trim()
    if (!value) {
      showToast(label('Please fill in the field', 'कृपया यह भरें'))
      return
    }
    setWizardStep((step) => step + 1)
  }

  function startWizard(type: keyof typeof wizardConfigs) {
    setWizardType(type)
    setWizardStep(0)
    setWizardData({})
  }

  async function copyLetter() {
    if (!generatedLetter) return
    await navigator.clipboard.writeText(generatedLetter)
    showToast(label('Copied to clipboard', 'कॉपी हो गया'))
  }

  function postForumQuestion() {
    const question = forumQuestion.trim()
    if (!question) {
      showToast(label('Please write your question', 'कृपया अपना प्रश्न लिखें'))
      return
    }
    const nextPosts = [
      {
        id: Date.now(),
        category: forumCategory,
        question,
        answers: [],
        timestamp: Date.now(),
      },
      ...forumPosts,
    ]
    setForumPosts(nextPosts)
    window.localStorage.setItem('nyaySathi_forum', JSON.stringify(nextPosts))
    setForumQuestion('')
    showToast(label('Posted anonymously', 'अनाम रूप से पोस्ट किया गया'))
  }

  return (
    <main className="nyay-app">
      <div className={`toast ${toast ? 'show' : ''}`}>{toast}</div>
      <header className="app-header">
        <div className="shell header-shell">
          <button className="brand" onClick={() => navigate('home')} aria-label="Go home">
            <span className="brand-mark"><Scale size={22} /></span>
            <span>Nyay Sathi</span>
            <small>Justice Companion</small>
          </button>
          <button
            className="language-toggle"
            onClick={() => {
              setLang((current) => (current === 'en' ? 'hi' : 'en'))
              showToast(lang === 'en' ? 'भाषा बदलकर हिंदी कर दी गई' : 'Language changed to English')
            }}
          >
            <Languages size={18} />
            {lang === 'en' ? 'हिंदी' : 'English'}
          </button>
        </div>
      </header>

      <nav className="app-nav" aria-label="Primary navigation">
        <div className="shell nav-scroll">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.page}
                className={`nav-pill ${page === item.page ? 'active' : ''}`}
                onClick={() => navigate(item.page)}
              >
                <Icon size={16} />
                {item.label}
              </button>
            )
          })}
        </div>
      </nav>

      <section className={`page ${page === 'home' ? 'active' : ''}`}>
        <div className="shell">
          <div className="hero-panel">
            <div>
              <p className="kicker">Free legal literacy, no login required</p>
              <h1>{label('Your Justice Companion', 'आपका न्याय साथी')}</h1>
              <p>
                {label(
                  'A warm guide to understanding and exercising legal rights in simple language.',
                  'कानूनी अधिकारों को सरल भाषा में समझने और उनका प्रयोग करने के लिए आपका मार्गदर्शक।',
                )}
              </p>
            </div>
            <HandHeart className="hero-icon" size={86} />
          </div>

          <div className="action-grid">
            <QuickAction icon={BookOpen} label="Know My Rights" onClick={() => navigate('rights')} />
            <QuickAction icon={MessageCircle} label="Ask a Question" onClick={() => navigate('chat')} muted />
            <QuickAction icon={FilePenLine} label="File a Complaint" onClick={() => navigate('complaint')} green />
            <QuickAction icon={Phone} label="Emergency Help" onClick={() => navigate('emergency')} muted />
          </div>

          <article className="info-card">
            <h2><ShieldCheck size={22} /> About Nyay Sathi</h2>
            <p>
              Nyay Sathi is a mobile-first legal rights companion for Indian citizens. It explains common
              situations, drafts basic complaint letters, and connects people to helplines. Information is
              for general awareness only and is not a substitute for advice from a qualified lawyer.
            </p>
          </article>
        </div>
      </section>

      <section className={`page ${page === 'rights' ? 'active' : ''}`}>
        <div className="shell">
          <SectionTitle icon={BookOpen} title={label('Know Your Rights', 'अपने अधिकार जानें')} subtitle={label('Plain-language rights for everyday situations.', 'रोजमर्रा की स्थितियों के लिए सरल भाषा में अधिकार।')} />
          <div className="category-grid">
            {rights.map((item) => {
              const Icon = iconMap[item.icon]
              return (
                <button
                  key={item.category}
                  className={`category-chip ${category === item.category ? 'active' : ''}`}
                  onClick={() => setCategory(category === item.category ? null : item.category)}
                >
                  <Icon size={26} />
                  <span>{item.category}</span>
                </button>
              )
            })}
          </div>
          <div className="stack">
            {visibleRights.flatMap((item) =>
              item.articles.map((article) => (
                <article className="article-card" key={`${item.category}-${article.title}`}>
                  <h3>{article.title}</h3>
                  <span>{article.law}</span>
                  <p>{article.body}</p>
                  <ol>
                    {article.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </article>
              )),
            )}
          </div>
        </div>
      </section>

      <section className={`page ${page === 'chat' ? 'active' : ''}`}>
        <div className="shell">
          <SectionTitle icon={MessageCircle} title={label('Ask a Question', 'प्रश्न पूछें')} subtitle={label('Describe your situation in your own words.', 'अपनी स्थिति अपने शब्दों में बताएं।')} />
          <article className="chat-card">
            <div className="chat-box">
              {messages.map((message, index) => (
                <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
                  {message.role === 'bot' && <strong>Nyay Sathi - </strong>}
                  {message.text}
                  {message.role === 'bot' && (
                    <p className="disclaimer">
                      {label('General information, not legal advice.', 'यह सामान्य जानकारी है, कानूनी सलाह नहीं।')}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="chat-input-row">
              <input
                value={chatInput}
                onChange={(event) => setChatInput(event.target.value)}
                onKeyDown={(event: KeyboardEvent<HTMLInputElement>) => {
                  if (event.key === 'Enter') sendChat()
                }}
                placeholder={label('Type your situation here...', 'अपनी स्थिति यहां लिखें...')}
              />
              <button onClick={sendChat}><Send size={18} /> Send</button>
            </div>
            <p className="privacy-note"><Shield size={15} /> Conversation stays in this browser session.</p>
          </article>
        </div>
      </section>

      <section className={`page ${page === 'complaint' ? 'active' : ''}`}>
        <div className="shell">
          <SectionTitle icon={FilePenLine} title={label('File a Complaint', 'शिकायत दर्ज करें')} subtitle={label('Guided wizards draft official complaint letters.', 'आधिकारिक शिकायत पत्र तैयार करने के लिए चरणबद्ध फॉर्म।')} />
          <article className="info-card">
            <div className="wizard-type-row">
              {(Object.keys(wizardConfigs) as (keyof typeof wizardConfigs)[]).map((type) => (
                <button className={wizardType === type ? 'selected' : ''} key={type} onClick={() => startWizard(type)}>
                  {type.toUpperCase()}
                </button>
              ))}
            </div>

            {!activeWizard && <p className="empty-note">{label('Select a complaint type above to begin.', 'शिकायत का प्रकार ऊपर चुनें।')}</p>}

            {activeWizard && (
              <div className="wizard">
                <h3>{activeWizard.title}</h3>
                <div className="wizard-steps">
                  {activeWizard.steps.map((step, index) => (
                    <span className={index < wizardStep ? 'done' : index === wizardStep ? 'active' : ''} key={step.key}>
                      {index < wizardStep ? <Check size={14} /> : index + 1}
                    </span>
                  ))}
                </div>

                {currentWizardField ? (
                  <form onSubmit={handleWizardNext}>
                    <label htmlFor="wizardInput">{currentWizardField.label}</label>
                    {currentWizardField.type === 'textarea' ? (
                      <textarea
                        id="wizardInput"
                        value={wizardData[currentWizardField.key] || ''}
                        onChange={(event) => setWizardData({ ...wizardData, [currentWizardField.key]: event.target.value })}
                        placeholder={currentWizardField.placeholder}
                      />
                    ) : (
                      <input
                        id="wizardInput"
                        value={wizardData[currentWizardField.key] || ''}
                        onChange={(event) => setWizardData({ ...wizardData, [currentWizardField.key]: event.target.value })}
                        placeholder={currentWizardField.placeholder}
                      />
                    )}
                    <div className="wizard-actions">
                      {wizardStep > 0 && (
                        <button type="button" className="soft" onClick={() => setWizardStep((step) => step - 1)}>
                          <ChevronLeft size={18} /> Back
                        </button>
                      )}
                      <button type="submit">
                        Next <ChevronRight size={18} />
                      </button>
                    </div>
                  </form>
                ) : (
                  <>
                    <pre className="letter-output">{generatedLetter}</pre>
                    <div className="wizard-actions">
                      <button className="soft" onClick={() => startWizard(wizardType!)}>
                        Start Over
                      </button>
                      <button onClick={copyLetter}><ClipboardCopy size={18} /> Copy to Clipboard</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </article>
        </div>
      </section>

      <section className={`page ${page === 'help' ? 'active' : ''}`}>
        <div className="shell">
          <SectionTitle icon={MapPin} title={label('Find Help Near Me', 'नजदीकी मदद खोजें')} subtitle={label('Legal aid, helplines, and support services across India.', 'भारत भर में कानूनी सहायता और हेल्पलाइन।')} />
          <article className="info-card">
            <div className="filter-row">
              <label className="search-field">
                <Search size={18} />
                <input value={helpSearch} onChange={(event) => setHelpSearch(event.target.value)} placeholder="Search city, state, or service" />
              </label>
              <select value={helpCategory} onChange={(event) => setHelpCategory(event.target.value)}>
                <option value="all">All Services</option>
                <option value="legal">Legal Aid</option>
                <option value="women">Women's Helpline</option>
                <option value="child">Child Helpline</option>
                <option value="senior">Senior Citizen</option>
                <option value="consumer">Consumer</option>
                <option value="labour">Labour</option>
              </select>
            </div>
            <div className="directory">
              {filteredHelp.map((item) => (
                <div className="directory-item" key={`${item.name}-${item.phone}`}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.city}, {item.state} - {item.category}</p>
                  </div>
                  <a href={`tel:${item.phone}`}><Phone size={16} /> {item.phone}</a>
                </div>
              ))}
              {filteredHelp.length === 0 && <p className="empty-note">No services found. Try adjusting your filters.</p>}
            </div>
          </article>
        </div>
      </section>

      <section className={`page ${page === 'emergency' ? 'active' : ''}`}>
        <div className="shell">
          <SectionTitle icon={Phone} title={label('Emergency Helplines', 'आपातकालीन हेल्पलाइन')} subtitle={label('One-tap access to national helplines.', 'राष्ट्रीय हेल्पलाइन तक एक टैप में पहुंच।')} />
          <div className="emergency-grid">
            {emergency.map((item) => {
              const Icon = item.icon
              return (
                <article className="emergency-card" key={item.name}>
                  <Icon size={34} />
                  <strong>{item.number}</strong>
                  <span>{item.name}</span>
                  <a href={`tel:${item.number.split('/')[0].replace(/\s/g, '')}`}><Phone size={15} /> Call</a>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className={`page ${page === 'forum' ? 'active' : ''}`}>
        <div className="shell">
          <SectionTitle icon={Users} title={label('Community Q&A', 'समुदाय प्रश्नोत्तर')} subtitle={label('Post anonymously and read volunteer-style answers.', 'अनाम रूप से प्रश्न पूछें और उत्तर पढ़ें।')} />
          <article className="info-card">
            <div className="forum-prompt">
              <ShieldCheck size={20} />
              <p><strong>Anonymous posting:</strong> Do not share identifying personal information.</p>
            </div>
            <select value={forumCategory} onChange={(event) => setForumCategory(event.target.value)}>
              <option value="general">General</option>
              <option value="police">Police & Arrest</option>
              <option value="women">Women's Safety</option>
              <option value="labour">Workplace/Labour</option>
              <option value="consumer">Consumer</option>
              <option value="tenant">Tenant/Housing</option>
              <option value="rti">RTI</option>
            </select>
            <textarea
              value={forumQuestion}
              onChange={(event) => setForumQuestion(event.target.value)}
              placeholder="What would you like to ask?"
            />
            <button className="post-button" onClick={postForumQuestion}><Send size={18} /> Post Question</button>
          </article>
          <div className="forum-list">
            {forumPosts.map((post) => (
              <article className="forum-post" key={post.id}>
                <div className="forum-meta">
                  <span>Anonymous</span>
                  <span>{new Date(post.timestamp).toLocaleDateString()}</span>
                  <strong>{post.category}</strong>
                </div>
                <h3>{post.question}</h3>
                {post.answers.length > 0 ? (
                  post.answers.map((answer) => <p className="answer" key={answer}>{answer}</p>)
                ) : (
                  <p className="empty-note">No answers yet.</p>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

function SectionTitle({ icon: Icon, title, subtitle }: { icon: typeof BookOpen; title: string; subtitle: string }) {
  return (
    <div className="section-title">
      <h2><Icon size={24} /> {title}</h2>
      <p>{subtitle}</p>
    </div>
  )
}

function QuickAction({ icon: Icon, label, onClick, muted, green }: { icon: typeof BookOpen; label: string; onClick: () => void; muted?: boolean; green?: boolean }) {
  return (
    <button className={`quick-action ${muted ? 'muted' : ''} ${green ? 'green' : ''}`} onClick={onClick}>
      <Icon size={19} />
      {label}
    </button>
  )
}
