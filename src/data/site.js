// Pages and the "See more" groups. icon = key in components/Icon.jsx
export const pages = {
  about: ['/about', 'About Me', 'Biography, career journey and interests', 'user'],
  qualifications: ['/qualifications', 'Academic Qualifications', 'Ph.D, SET, MBA, M.Phil and more', 'cap'],
  experience: ['/experience', 'Teaching Experience', 'Two colleges, from 2010 onwards', 'clock'],
  subjects: ['/subjects', 'Subjects Handled', 'Accounting, management and law', 'book'],
  publications: ['/publications', 'Research Publications', 'Search and filter every paper', 'doc'],
  conference: ['/publications?type=conference', 'Conference Proceedings', 'Papers presented at conferences', 'mic'],
  guidance: ['/research-guidance', 'Research Guidance', 'PhD supervision and research titles', 'compass'],
  scholars: ['/research-guidance#scholars', 'PhD Scholars', 'Scholars, status and mode of study', 'cap'],
  editorial: ['/responsibilities#editorial', 'Editorial Contributions', 'Co-editor and editorial board roles', 'pen'],
  books: ['/books', 'Books', 'Textbooks with co-authors and ISBN', 'book'],
  videos: ['/digital-learning', 'Educational Videos', "Subbu's E-Learning SPKC on YouTube", 'play'],
  methodology: ['/digital-learning#methodology', 'Teaching Methodology', 'Video tutorials and Google Classroom', 'screen'],
  awards: ['/awards', 'Awards & Recognitions', 'Honours from 2022 and 2024', 'award'],
  talks: ['/resource-person', 'Resource Person Activities', 'Guest lectures and invited talks', 'mic'],
  fdp: ['/development', 'Faculty Development', 'FDPs attended', 'spark'],
  duties: ['/responsibilities', 'Institutional Responsibilities', 'Committees and memberships', 'building'],
  programmes: ['/programmes', 'Organised Programmes', 'Seminars, quizzes and workshops', 'calendar'],
  contact: ['/contact', 'Contact', 'Email, phone and address', 'mail'],
}

export const groups = {
  about: ['About', 'Who she is and how she got here.', ['about', 'qualifications', 'experience', 'contact']],
  research: ['Research', 'Papers, books and doctoral guidance.', ['publications', 'conference', 'guidance', 'scholars', 'editorial', 'books']],
  teaching: ['Teaching', 'What she teaches and how.', ['subjects', 'experience', 'videos', 'methodology']],
  achievements: ['Achievements', 'Honours, talks and service.', ['awards', 'talks', 'fdp', 'duties', 'programmes']],
}
