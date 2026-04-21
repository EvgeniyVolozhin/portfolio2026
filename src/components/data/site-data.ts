import logo from '../../shared/images/logo.png'
import heroImage from '../../shared/images/hero.png'
import meImage from '../../shared/images/me.png'

import skillGit from '../../shared/images/skills/git.png'
import skillJs from '../../shared/images/skills/js.png'
import skillSass from '../../shared/images/skills/sass.png'
import skillNest from '../../shared/images/skills/nest.png'
import skillStory from '../../shared/images/skills/story.png'
import skillNest2 from '../../shared/images/skills/nest2.png'
import skillGit2 from '../../shared/images/skills/git2.png'
import skillStory2 from '../../shared/images/skills/story2.png'
import skillSocket from '../../shared/images/skills/socket.png'
import skillSass2 from '../../shared/images/skills/sass2.png'

import expGoogle from '../../shared/images/experience/google.png'
import expYoutube from '../../shared/images/experience/youtube.png'
import expApple from '../../shared/images/experience/apple.png'

import projectOne from '../../shared/images/project/01.png'
import projectTwo from '../../shared/images/project/02.png'
import projectThree from '../../shared/images/project/03.png'

import testOne from '../../shared/images/test/frame01.png'
import testTwo from '../../shared/images/test/frame02.png'

import socialFacebook from '../../shared/images/social/facebook.png'
import socialFace from '../../shared/images/social/face.png'
import socialX from '../../shared/images/social/x.png'
import socialFace2 from '../../shared/images/social/face2.png'

export const brand = {
  name: 'Personal',
  logo,
}

export const navItems = [
  { label: 'About Me', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Project', href: '#projects' },
  { label: 'Contact Me', href: '#contact' },
]

export const hero = {
  greeting: "Hello I'am",
  name: 'Evgeniy volozhin.',
  roleFirst: 'Full Stack',
  roleSecond: 'Developer',
  locationLine: 'Based In Lithuania.',
    description:
      "I'm Evgeniy volozhin Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
  image: heroImage,
}

export const socialLinks = [
  { icon: socialFace, href: '#', label: 'social profile one' },
  { icon: socialFacebook, href: '#', label: 'facebook' },
  { icon: socialX, href: '#', label: 'x profile' },
  { icon: socialFace2, href: '#', label: 'social profile two' },
]

export const skills = [
  { name: 'Git', icon: skillGit },
  { name: 'Javascript', icon: skillJs, highlighted: true },
  { name: 'Sass/Scss', icon: skillSass },
  { name: 'Nest.Js', icon: skillNest },
  { name: 'Storybook', icon: skillStory },
  { name: 'Nest.Js', icon: skillNest2 },
  { name: 'Git', icon: skillGit2 },
  { name: 'Storybook', icon: skillStory2 },
  { name: 'Socket.Io', icon: skillSocket },
  { name: 'Sass/Scss', icon: skillSass2 },
]

export const experiences = [
  {
    logo: expGoogle,
    role: 'Lead Software Engineer at Google',
    period: 'Nov 2019 - Present',
    description:
      "As a Senior Software Engineer at Google, I played a pivotal role in developing innovative solutions for Google's core search algorithms.",
  },
  {
    logo: expYoutube,
    role: 'Software Engineer at Youtube',
    period: 'Jan 2017 - Oct 2019',
    description:
      "At Youtube, I served as a Software Engineer, focusing on the design and implementation of backend systems for the social media giant's dynamic platform.",
  },
  {
    logo: expApple,
    role: 'Junior Software Engineer at Apple',
    period: 'Jan 2016 - Dec 2017',
    description:
      'During my tenure at Apple, I held the role of Software Architect, where I played a key role in shaping the architecture of mission-critical software projects.',
  },
]

export const about = {
  title: 'About Me',
  image: meImage,
  paragraphs: [
    "I'm a passionate, self-proclaimed designer who specializes in full stack development (React.js and Node.js).",
    "I am very enthusiastic about bringing the technical and visual aspects of digital products to life.",
    'Ever since I was a kid, I enjoyed making things from scratch.',
  ],
}

export const projects = [
  {
    index: '01',
    title: 'Crypto Screener Application',
    description: "I've been using this sample copy to mirror your screenshot layout and content rhythm.",
    image: projectOne,
  },
  {
    index: '02',
    title: 'Euphoria - Ecommerce (Apparels) Website Template',
    description: 'Project section is ready for replacing with real portfolio cases and links.',
    image: projectTwo,
  },
  {
    index: '03',
    title: 'Blog Website Template',
    description: 'This card remains intentionally simple so we can style and animate it next.',
    image: projectThree,
  },
]

export const testimonials = [
  { avatar: testOne, name: 'Evren Shah', role: 'Designer', text: 'I recently had to jump on 10+ calls.' },
  { avatar: testTwo, name: 'Flora Shoen', role: 'Designer', text: 'I recently had to jump on 10+ calls.' },
  { avatar: testOne, name: 'Evren Shah', role: 'Designer', text: 'I recently had to jump on 10+ calls.' },
]

export const contact = {
  title: "Let's talk for Something special",
  description: 'I seek to push the limits of creativity to create high-engaging and user-friendly experiences.',
  email: 'youremail@gmail.com',
  phone: '1234567890',
}
