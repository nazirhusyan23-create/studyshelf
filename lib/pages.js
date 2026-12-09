import { SITE_NAME } from '@/lib/supabase';

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export const PAGES = {
  'about-us': {
    title: 'About Us',
    body: [
      `${SITE_NAME} is a free online library for students and teachers. We collect school textbooks, study guides and exam papers in one place so that learners can read them online or download them as PDF without signing up.`,
      'Alongside the books, we publish original articles, study tips and solved exam papers written for students preparing for their board and entrance exams.',
      'Our goal is to make learning resources easier to discover and use. We aim to explain concepts clearly and organize available material so students can spend more time learning.',
      'StudyShelf is an independent educational website and is not affiliated with any school, examination board, government department or textbook publisher unless a page explicitly says otherwise.',
    ],
    description: 'Learn about StudyShelf, an independent educational website sharing study resources, textbook information and original learning articles.',
  },
  'contact-us': {
    title: 'Contact Us',
    body: [
      'For questions about a book, an error in an article, a copyright concern or a suggestion for new material, contact the StudyShelf team using the email address below.',
      email ? `Email: ${email}` : 'A contact email address is not currently available. Please check back later.',
    ],
    description: 'Contact StudyShelf to report an error, suggest educational material or submit a copyright and content concern.',
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    description: 'Read the StudyShelf privacy policy, including information about website operations, cookies and advertising.',
    body: [
      `This policy explains how ${SITE_NAME} collects and uses information when you visit our website.`,
      '## Information we collect',
      'When you visit the website, the hosting and infrastructure providers may process technical information such as your IP address, browser type, device information, requested pages and server logs to deliver and secure the service. We do not ask visitors to create an account to browse the public study resources.',
      '## Cookies and advertising',
      'If Google AdSense advertising is enabled, Google and its advertising partners may use cookies or similar technologies to serve and measure ads and, where permitted, personalise advertising based on your visits to this and other websites. The use of these technologies depends on your location and applicable consent requirements.',
      'For more information about how Google may use data on publisher sites, read https://policies.google.com/technologies/partner-sites.',
      '## How we use information',
      'Technical information is used to operate, maintain and protect the website. If you contact us, the information you provide is used to respond to your message. Advertising-related information may also be processed when advertising is active.',
      '## Children',
      'The website provides educational material that may be used by students. Visitors should avoid including sensitive personal information in messages or requests. Parents and guardians should supervise younger users when they use online services.',
      '## Your choices',
      'You can block or delete cookies in your browser settings. Doing so may change which ads you see, but you can still use the site.',
      '## Changes',
      'We may update this policy from time to time. The latest version is always on this page.',
      email ? `## Contact\nQuestions about this policy: ${email}` : '## Contact\nA contact email address is not currently available. Please check back later.',
    ],
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions',
    description: 'Review the terms for using StudyShelf educational resources and website content.',
    body: [
      `By using ${SITE_NAME} you agree to these terms.`,
      '## Use of the website',
      'The material on this website is provided for personal, educational use. You may not use it to harass others, attempt to damage the website, or copy our original articles and papers for sale.',
      '## Content',
      'Books, documents, excerpts and other third-party materials remain the property of their respective copyright holders. StudyShelf should only host or link to material where it has permission or another valid legal basis to do so. Original StudyShelf articles may be reused only with the website owner’s permission.',
      '## No warranty',
      `${SITE_NAME} is provided as is, without warranties of any kind. We are not liable for any loss arising from the use of this website.`,
      '## Links and ads',
      'The site may contain advertisements and links to other websites. We are not responsible for the content of those websites.',
      '## Changes',
      'We may change these terms at any time. Continued use of the website means you accept the updated terms.',
    ],
  },
  disclaimer: {
    title: 'Disclaimer and Copyright',
    description: 'Read StudyShelf educational disclaimers, content accuracy notes and copyright contact information.',
    body: [
      'StudyShelf provides educational information and learning resources. The website is independent and is not an official source for any school, examination board or publisher. Third-party books and documents remain the property of their respective rights holders; only material that StudyShelf is authorised to distribute should be hosted here.',
      '## Copyright removal requests',
      'If you are the copyright owner of any material on this website and want it removed, please contact us with the address of the page, proof that you own the rights, and your contact details. We will review the request and remove the material promptly.',
      '## Accuracy',
      'Study material, solutions and papers are provided as a guide. Always check official sources and your teacher for the latest syllabus and exam rules.',
      email ? `Contact: ${email}` : 'Contact: A contact email address is not currently available.'
    ],
  },
};
