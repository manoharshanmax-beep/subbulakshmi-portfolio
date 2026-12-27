import { publications } from './publications'
import { engagements } from './engagements'

export const profile = {
  name: 'Dr. T. S. Subbulakshmi',
  role: 'Assistant Professor of Commerce',
  college: 'Sri Paramakalyani College (SF), Alwarkurichi',
  email: 'r.a.subbu123@gmail.com',
  phone: '9486940644',
  address: 'No. 29, Perumal West Car Street, Tirunelveli Junction, Tirunelveli - 627001',
  youtube: 'https://youtube.com/channel/UCUzNOhiwXfp78vTiWeaAXVg',
  channel: "Subbu's E-Learning SPKC",
  videos: 467,
  summary: 'An accomplished educator with a demonstrated ability to teach, motivate and direct students while keeping interest and achievement high, helping them learn better across many areas.',
}

export const qualifications = [
  ['Ph.D', 'Manonmaniam Sundaranar University, Tirunelveli', 'July 2016', ''],
  ['SET', 'Mother Teresa University', '2017', ''],
  ['MBA', 'Manonmaniam Sundaranar University, Tirunelveli', '2016', '68.18%'],
  ['M.Phil', 'Manonmaniam Sundaranar University, Tirunelveli', '2003', '62%'],
  ['M.Com', 'Manonmaniam Sundaranar University, Tirunelveli', '2002', '68.8%'],
  ['B.Com', 'Sri Sarada College for Women, Tirunelveli', '2000', '79%'],
]

export const experience = [
  ['2016 to present', 'Sri Paramakalyani College (SF), Alwarkurichi', 'Assistant Professor of Commerce'],
  ['December 2010 to 2015', 'Sri Sarada College for Women, Tirunelveli', 'Assistant Professor, Department of Commerce'],
]

export const subjectGroups = [
  ['Accounting and finance', ['Corporate Accounting I & II', 'Advanced Corporate Accounting', 'Advanced Financial Accounting', 'Banking Theory, Law & Practice', 'Capital Market']],
  ['Management and marketing', ['Business Management', 'Human Resource Management', 'Marketing', 'Organizational Behaviour', 'Business Communication']],
  ['Law', ['Business Law', 'Company Law I & II']],
]
export const subjects = subjectGroups.flatMap(([, list]) => list)

export const scholars = [
  ['Mrs. V. Ulagammal', 'A study on job satisfaction and OCB among private school teachers in Tirunelveli District', 'January 2018', 'Awarded', 'Part-time'],
  ['Miss. E. Poomari', 'A study on QWL among private sector bank employees in Tirunelveli District', 'March 2020', 'Awarded', 'Full-time'],
  ['R. Anandi', 'A study on cause and effect of stress among faculties of self-finance colleges in Tuticorin District', 'March 2020', 'Awarded', 'Part-time'],
  ['Suba', 'A study on barriers to implementing, and new strategies of, solar energy power system with reference to Thoothukudi District', 'August 2021', 'Submitted', 'Part-time', 'Co-guide'],
  ['S. Padma Devi', 'Customer gratification towards home food delivery systems in Tuticorin District', '2024', 'Registered, DC stage', 'Part-time'],
]

// title | co-author | ISBN
export const books = [
  ['Business Communication', '', '978-93-89736-94-6'],
  ['Human Resource Management', '', ''],
  ['Industrial Law', 'Dr. Tamilarasi (Bharathiar University)', ''],
  ['Industrial Law', 'Dr. R. Jayalakshmi', ''],
  ['Management Accounting', 'Written by 3 authors', '978-93-89736-09-0'],
  ['Capital Market', '', '978-93-89501-89-6'],
  ['Entrepreneurial Development', '', '978-93-89051-93-3'],
  ['Principles of Insurance', 'Dr. R. Jayalakshmi', '978-93-5577-308-1'],
  ['Principles of Management', 'Dr. R. Jayalakshmi', '978-93-5577-546-7'],
  ['Stock Market', 'Dr. R. Jayalakshmi', '978-93-5577-760-7'],
]

export const awards = [
  ['2024', 'Thanga Mangai Award', 'Ulaga Tamil Periyakam'],
  ['2024', 'Abdul Kalam Award', 'Ulaga Tamil Periyakam'],
  ['May 2022', 'PERFICO Award: Best Valuable E-Content Developer of the Year', 'DHL Foundation with Universiti Malaysia Kelantan, Malaysia'],
  ['April 2022', 'Best Virtual Tutor Award', 'Gurukula Foundation'],
  ['March 2022', 'Women Transforming Nation Award', 'Women Lead'],
  ['2022', 'Best Resource Person Award', 'Annamacharya PG College of Computer Science'],
  ['2022', 'Best Faculty Award', 'IOT Academy'],
]

export const fdps = [
  ['16-22 December 2021', 'One week FDP on Developing MOOCs: Concepts and Tools', 'TLC Ramanujan College, New Delhi'],
  ['31 December 2021 to 6 January 2022', 'One week FDP on Academic Research Writing', 'TLC Ramanujan College, New Delhi'],
  ['31 January to 6 February 2022', 'One week FDP on Teaching and Learning Methods: From Micro-Teaching to Peer Learning', 'TLC Ramanujan College, New Delhi'],
]

export const responsibilities = {
  'Doctoral committee memberships (PhD)': ['P. Jothi, Manonmaniam Sundaranar University', 'S. Bindhu, Manonmaniam Sundaranar University', 'M. Subbulakshmi, Manonmaniam Sundaranar University', 'M. Visalakshi, Sri Sarada College for Women / MSU', 'K. Subbulakshmi, Sri Paramakalyani College / MSU'],
  'College committees': ['Research Committee Member, Sri Paramakalyani College', 'IQAC Member, Sri Paramakalyani College', 'IIC Member, Sri Paramakalyani College'],
  'Editorial contributions': ['Co-editor, national peer reviewed edited book "Emerging Trends in Indian Education System", May 2023', 'Editorial Board Member, International Journal of Business Intelligent (IJBI), December 2024 to November 2026'],
  'Life memberships': ['Indian Academic Researchers Association, Trichy', 'Indian Accounting Association, Thanjavur Chapter'],
  'College and departmental work': ['Member, DVV Committee for SSR submission, 2020-21', 'Criteria VI member and joint coordinator for AQAR submission, 2022 to date', 'IQAC member, assisted in AQAR submission (Criteria VI), 2022-23', 'Magazine Committee member, compiled the college magazine, 2021-22', 'Member, Naan Mudhalvan, 2022-23'],
}

// date | programme | role
export const programmes = [
  ['19 December 2024', 'Panel discussion at Millet Mela 2024', 'Moderator and coordinator'],
  ['27 August 2024', 'Inaugural seminar on Developing Entrepreneurial Competencies (IIC Incubation Cell and ED Cell)', 'Coordinator'],
  ['9 July 2024', 'One day seminar on Research Methodology with R&D Cell', 'Co-organiser'],
  ['5 September 2023', "Shiksha Parv 2023, Teacher's Day celebrations", 'Co-organiser'],
  ['24-25 March 2023', 'Two day SPSS workshop', 'Executive member'],
  ['5 November 2022', 'One day SPSS workshop', 'Joint organiser'],
  ['8 March 2021', 'International webinar on research ethics and research opportunities for women abroad', 'Co-organiser'],
  ['8 March 2021', 'International Women\'s Day: "Choose to Challenge"', 'Organising Secretary'],
  ['2020', 'National level online quiz on Entrepreneurial Development', 'Organising Secretary'],
  ['16 March 2020', 'Commerce Exhibition', 'Co-organiser'],
  ['', 'IIIrd National level e-Quiz for NET/SET aspirants in Commerce', 'Organising Secretary'],
]

export const outside = [
  { org: 'Skill Developer (international collaboration) and Bharathi Chudar, United Kingdom', role: 'Convener', work: 'Convened weekly sessions on different topics, 7.00 to 8.00 pm' },
  { org: 'Tamizhal Innaivom, Ulaga Tamil Periyakkam', role: 'Joint Secretary, Tirunelveli District', work: 'Organised a "Bharathi" programme for Bharathiyar\'s birthday, 10 September 2022' },
  { org: 'Tamizhal Innaivom, Ulaga Tamil Periyakkam', role: 'Joint Secretary, Tirunelveli District', work: 'Organised a programme on "Siddargal Koorum Nilayamai", 25 September 2023', link: 'https://youtu.be/6xZz2BjkxQ8' },
]

// value, suffix, label, link. Counts come from the lists, so they update when you edit them.
export const stats = [
  [14, '+', 'years of teaching experience', '/experience'],
  [profile.videos, '', 'educational videos', '/digital-learning'],
  [publications.filter((p) => p.ugc).length, '', 'UGC-listed publication entries', '/publications?type=ugc'],
  [books.length, '', 'published books', '/books'],
  [scholars.filter((s) => s[3] === 'Awarded').length, '', 'PhD scholars awarded', '/research-guidance'],
  [engagements.length, '', 'academic engagements', '/resource-person'],
]
