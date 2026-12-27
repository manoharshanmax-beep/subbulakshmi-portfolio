// One line per entry: title | venue | organiser | year | ISSN/ISBN (with details)
// Leave a field empty when the CV does not give it.
const rows = (text, extra) => text.trim().split('\n').map((line) => {
  const [title, venue, organiser, year, id, type, level] = line.split('|').map((s) => s.trim())
  return { title, venue, organiser, year: year ? Number(year) : null, id, ...extra(type, level, venue) }
})

// CV table "UGC listed publications and conference proceedings" (numbered 1-28 in the CV; there is no No. 8)
const ugc = rows(`
Policyholder's perception towards CRM of Star Health and Allied Insurance Company in Tirunelveli|Southern Economist||2015|ISSN 0038-4046
A study on quality work life among bank employees in Tirunelveli|Roots International Journal of Multidisciplinary Research|Mangayarkarasi College of Arts and Science, Madurai|2016|
A study on brand loyalty and customer satisfaction in Samsung home appliances in Tirunelveli|A Journal of Management Research Consortium|St. John's College, Palayamkottai|2017|
A study on perception of employees towards performance appraisal methods in nationalized banks in Tirunelveli city|Journal of Management and Science|Loyola College, Chennai|2018|
A study on the conflict resolution in service sector with reference to Tirunelveli|Roots International Journal of Multidisciplinary Research|Sri Paramakalyani College, Alwarkurichi|2018|
A study on woman employees in educational sector|Journal of Management and Science||2018|
A study on employee morale in service sector|Sadakath: A Research Bulletin (UGC No. 64130)|Sadakathullah Appa College, Palayamkottai|2019|ISSN 2347-7644
Stress management on private school teachers in Palayamkottai|International Journal of Advance and Innovative Research|Jain Center for Management Studies, Bangalore|2019|ISSN 2394-7780
A study on job satisfaction among private school teachers in Tirunelveli district|Wesleyan Journal of Research||2020|ISSN 0975-1386, pp. 23-28
A study on brand preferences and brand loyalty among women towards cosmetic products in Ambasamudram Taluk|Wesleyan Journal of Research||2020|ISSN 0975-1386, p. 167
A study on stress management among private sector bank employees in Tuticorin District|Wesleyan Journal of Research||2020|ISSN 0975-1386, p. 13
A study on impact of mass media in Tenkasi District|Studies in Indian Place Names||2020|ISSN 2394-3114
A study on consumer buying behavior of bathing soaps in Tenkasi District|Utkal Historical Research Journal||2021|ISSN 0976-2132
A study on consumer buying behavior towards green marketing in Thoothukudi district|Utkal Historical Research Journal|||ISSN 0976-2132
Impact of e-learning among students in rural areas of Tirunelveli District|Journal of Education: Rabindra Bharati University, Vol. XXIII, No. 12(V)||2021|ISSN 0972-7175
A study on complications and dependency among senior citizens in Tirunelveli District|International Journal of Early Childhood Special Education (Scopus), Vol. 14, Issue 02||2022|ISSN 1308-5581
Quality control in food industry through statistical techniques|Journal of Tianjin University Science and Technology (Scopus), Vol. 55, Issue 06||2022|ISSN 0493-2137
Quality of work life among employees at nationalized banks in Tirunelveli District|Journal of Management and Entrepreneurship, Vol. 16, No. 4 (II)||2021|ISSN 2229-5348
Job satisfaction among arts and science college faculty members in Tenkasi District|IJFANS (UGC Group I), Vol. 11, Iss. 12, pp. 260-264||2023|ISSN 2320-7876
A study on barriers to implement and new strategies of solar energy power system with reference to Tirunelveli District|NeuroQuantology (Scopus), Vol. 20, No. 10||2022|ISSN 1303-5150
A study on the work-life balance of workers in the textile industry in Thoothukudi town|Journal of Management and Entrepreneurship, Vol. 17, No. 17 (I), pp. 126-130||2022|ISSN 2229-5348
Examining the relationship between technical barriers and customer satisfaction in solar energy adoption|NeuroQuantology, Vol. 20, Iss. 19, pp. 6097-6102||2022|
Barriers to implementing solar energy power systems and new strategies: A comparative analysis based on educational qualification and occupation|NeuroQuantology, Vol. 20, Iss. 19, pp. 6103-6112||2022|
A study on problems and challenges of women entrepreneurs in Thoothukudi District|IJFANS (UGC Group I), Vol. 11, Iss. 8, pp. 2267-2273||2022|ISSN 2320-7876
Barriers to implementing solar energy systems in buildings: The company perspective with reference to Tirunelveli District|Indian Journal of Applied Research, Vol. 13, Issue 07||2023|ISSN 2249-555X
A study on barriers for implementing energy initiatives in Thoothukudi District|Journal of Systems Engineering and Electronics, Vol. 34, Issue 3||2024|ISSN 1671-1793
A study on health and wellness of faculty members of self-finance stream in Tenkasi District|IPE Journal of Management, Vol. 14, No. 03||2024|ISSN 2249-9040
`, (_t, _l, venue) => ({ kind: 'Journal article', ugc: true, level: /International/.test(venue) ? 'International' : null }))

// CV table "Paper presentations and conference proceedings / journals (UGC non-listed)"
// last two fields: kind (C proceeding, J journal, B book chapter, K book), level
const other = rows(`
Financial inclusion opportunities and challenges: RBI's role in financial inclusion||Aditanar College, Tiruchendur|2011||C|State
Foreign direct investment in retail in India: An analysis||St. Xavier's College, Palayamkottai|2012|ISBN 976-93-5067-214-3|C|National
Green management in hotel industry in India|COMM-ZINE Service Sector Management (edited book)|Sri Sarada College for Women||ISBN 978-81926040-1-5|B|
Bancassurance in India||St. Xavier's College, Palayamkottai|2013|ISBN 978-819239756-8|C|State
The emerging trends of e-commerce||V.H.N. Senthikumara Nadar College (Autonomous), Virudhunagar|2013||C|International
Proceeding of the budding styles in banking industry||Sri Sarada College for Women|2015|ISBN 978-81-926040-6-0|C|National
A study on job satisfaction and organizational citizenship behavior among private school teachers in Tirunelveli||St. Xavier's College, Palayamkottai|2017||C|National
The need for contemporary practices in CRM in banking sector after demonetization||St. Xavier's College, Palayamkottai|2017||C|National
A study on the impact of media among students in Tirunelveli||Sri Sarada College for Women, Tirunelveli|2018|ISBN 978-8193-38212-7|C|International
A study on customer satisfaction on household products in Tirunelveli||Sadakathullah Appa College, Palayamkottai|2018||C|National
Mediclaim policies in India: An overview|Pragnavani, a multidisciplinary journal|||ISSN 2249-6017|J|
A study on customer satisfaction and functions rendered by Postal Department in Ambasamudram Taluk|B-Digest, Journal of Commerce and Management|||ISSN 0975-2617|J|
A study on customer attitude towards digital marketing in the Palayamkottai area|B-Digest, Journal of Commerce and Management|||ISSN 0975-2617|J|
A study on buying behavior and customer satisfaction of various car brands in Alankulam Taluk|ABS Books Publisher|||ISBN 978-93-86088-50-5|K|
Employability skills for commerce students|Impact of Skill Development on Rural Youth in India|ANJAC College|2022||C|National
A study on work-life balance among private sector bank employees in Tirunelveli District|AVLOKAN 2.0|Jain Centre for Management Studies, Bengaluru|2022|ISBN 978-93-91260-28-6|C|International
A study on micro finance and rural development in Thoothukudi District|AVLOKAN 2.0|Jain Centre for Management Studies, Bengaluru|2022|ISBN 978-93-91260-28-6|C|International
A study on brand preference and brand loyalty on online shopping apps in Tenkasi District|Recent Trends in Multidisciplinary Research, p. 470 (edited book)||2023|ISBN 978-93-91387-26-6|B|
Paradigm shift towards sustainable business and management practices|Edited book|||ISBN 978-81-951746-9-0|B|
`, (type, level) => ({ kind: { C: 'Conference proceeding', J: 'Journal article', B: 'Book chapter', K: 'Publication' }[type], ugc: false, level: level || null }))

export const publications = [...ugc, ...other].map((p, i) => ({ ...p, key: i }))

export const categories = [
  ['all', 'All publications', () => true],
  ['ugc', 'UGC-listed', (p) => p.ugc],
  ['international', 'International journals', (p) => p.kind === 'Journal article' && p.level === 'International'],
  ['national', 'National journals', (p) => p.kind === 'Journal article' && p.level === 'National'],
  ['conference', 'Conference proceedings', (p) => p.kind === 'Conference proceeding'],
  ['chapter', 'Book chapters', (p) => p.kind === 'Book chapter'],
]
