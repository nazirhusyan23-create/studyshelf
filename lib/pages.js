import { SITE_NAME } from '@/lib/supabase';

const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;

export const PAGES = {
  'about-us': {
    title: 'About Us',
    body: [
      `${SITE_NAME} is a free online library for students and teachers. We collect school textbooks, study guides and exam papers in one place so that learners can read them online or download them as PDF without signing up.`,
      'Alongside the books, we publish original articles, study tips and solved exam papers written for students preparing for their board and entrance exams.',
      'Our goal is simple: make quality study material easy to find, easy to read on a phone, and free to use.',
    ],
  },
  'contact-us': {
    title: 'Contact Us',
    body: [
      'We read every message. You can contact us about a book, a mistake in an article, a copyright concern, or a suggestion for new material.',
      email ? `Email: ${email}` : 'Please reach us through the email address listed on our website.',
      'We usually reply within a few working days.',
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    body: [
      `This policy explains how ${SITE_NAME} collects and uses information when you visit our website.`,
      '## Information we collect',
      'We do not require you to create an account to read or download books. Like most websites, our servers record basic technical data such as your IP address, browser type, pages visited and the time of your visit.',
      '## Cookies and advertising',
      'We use Google AdSense to show ads. Google and its partners use cookies, including the DoubleClick cookie, to show ads based on your visits to this and other websites. You can opt out of personalised advertising at https://www.google.com/settings/ads. You can also visit https://www.aboutads.info to opt out of third-party vendors that use cookies for personalised advertising.',
      'Third-party vendors, including Google, use cookies to serve ads based on a user\'s previous visits to our website. Learn more about how Google uses data at https://policies.google.com/technologies/partner-sites.',
      '## How we use information',
      'We use the information to keep the website working, understand which material is useful, prevent abuse, and show relevant ads. We do not sell your personal information.',
      '## Children',
      'Our website is intended for students. We do not knowingly collect personal information from children.',
      '## Your choices',
      'You can block or delete cookies in your browser settings. Doing so may change which ads you see, but you can still use the site.',
      '## Changes',
      'We may update this policy from time to time. The latest version is always on this page.',
      email ? `## Contact\nQuestions about this policy: ${email}` : '',
    ],
  },
  'terms-and-conditions': {
    title: 'Terms and Conditions',
    body: [
      `By using ${SITE_NAME} you agree to these terms.`,
      '## Use of the website',
      'The material on this website is provided for personal, educational use. You may not use it to harass others, attempt to damage the website, or copy our original articles and papers for sale.',
      '## Content',
      'Books and documents on this site belong to their respective authors and publishers. Articles and papers written by us remain our property. We try to keep everything accurate but cannot guarantee that it is free of errors.',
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
    body: [
      'This website is for educational purposes only. We do not intend to infringe any copyright.',
      '## Copyright removal requests',
      'If you are the copyright owner of any material on this website and want it removed, please contact us with the address of the page, proof that you own the rights, and your contact details. We will review the request and remove the material promptly.',
      '## Accuracy',
      'Study material, solutions and papers are provided as a guide. Always check official sources and your teacher for the latest syllabus and exam rules.',
      email ? `Contact: ${email}` : '',
    ],
  },
};
