// Site-wide navigation and links. One place to change what the header and footer show.

export const primaryNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  // Hidden in the header on small phones (five tabs don't fit one row); always in the footer.
  { label: 'Archive', href: '/archive/', hideOnPhones: true },
  { label: 'Resume', href: '/resume/' },
  { label: 'Contact', href: '/contact/' },
];

export const email = 'mjd0530@gmail.com';

export const profiles = {
  linkedin: 'https://www.linkedin.com/in/mikedemar/',
  dribbble: 'https://dribbble.com/mikedemar',
  x: 'https://x.com/mikedemar',
};

// MDOS: a retro OS playground for design-to-code experiments (repo mjd0530/mdos).
// TODO(mike): switch to https://os.mikedemar.com/ once its DNS is set up (MDOS D-013).
export const mdosUrl = 'https://mjd0530.github.io/mdos/';

// MDOS is in the footer at every size; the header link hides on phones to keep the nav on one row.
export const footerLinks = [
  { label: 'Email', href: `mailto:${email}` },
  { label: 'LinkedIn', href: profiles.linkedin },
  { label: 'Dribbble', href: profiles.dribbble },
  { label: 'X', href: profiles.x },
  { label: 'Resume', href: '/resume/' },
  { label: 'Archive', href: '/archive/' },
  { label: 'MDOS', href: mdosUrl },
];
