import { useMemo, useState } from 'react'
import {
  Activity, ArrowRight, ArrowUpRight, Bell, BookOpen, CalendarDays, Check,
  ChevronDown, CircleHelp, Clock3, Compass, GraduationCap, LayoutDashboard,
  MapPin, Menu, MessageCircle, MoreHorizontal, Plus, Search, Sparkles, Users, X,
} from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, XAxis } from 'recharts'

const initialEvents = [
  { id: 1, category: 'ACADEMICS', title: 'Designing for a greener tomorrow', place: 'Innovation Lab · Block C', time: '10:30 AM', day: 'Today', color: 'mint', icon: Sparkles, joined: false },
  { id: 2, category: 'CULTURE', title: 'Open mic under the stars', place: 'Amphitheatre', time: '5:00 PM', day: 'Today', color: 'peach', icon: MessageCircle, joined: true },
  { id: 3, category: 'COMMUNITY', title: 'Sunday cycling crew', place: 'North Gate · 2.4 km', time: '7:00 AM', day: 'Tomorrow', color: 'lavender', icon: Activity, joined: false },
  { id: 4, category: 'ACADEMICS', title: 'Portfolio review: studio hour', place: 'Design Hub · Room 12', time: '1:00 PM', day: 'Today', color: 'mint', icon: BookOpen, joined: false },
  { id: 5, category: 'WELLNESS', title: 'Sunset yoga on the lawn', place: 'East Lawn', time: '6:15 PM', day: 'Tomorrow', color: 'lavender', icon: Activity, joined: false },
  { id: 6, category: 'CULTURE', title: 'Campus film society: short films', place: 'Black Box Theatre', time: '7:30 PM', day: 'Fri, Nov 20', color: 'peach', icon: MessageCircle, joined: false },
  { id: 7, category: 'COMMUNITY', title: 'Volunteer with the garden team', place: 'Community Garden', time: '9:00 AM', day: 'Sat, Nov 21', color: 'mint', icon: Users, joined: false },
  { id: 8, category: 'ACADEMICS', title: 'Build night: ideas into prototypes', place: 'Innovation Lab · Block C', time: '4:00 PM', day: 'Sat, Nov 21', color: 'lavender', icon: Sparkles, joined: false },
]

const chartData = [
  { day: 'Mon', value: 32 }, { day: 'Tue', value: 46 }, { day: 'Wed', value: 40 },
  { day: 'Thu', value: 62 }, { day: 'Fri', value: 54 }, { day: 'Sat', value: 78 }, { day: 'Sun', value: 66 },
]

const navItems = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My classes', icon: BookOpen, badge: '4' },
  { label: 'Campus events', icon: CalendarDays },
  { label: 'Community', icon: Users },
]

const initialTasks = [
  { id: 1, text: 'Submit human-centered design brief', due: 'Today, 6:00 PM', done: false, tone: 'green' },
  { id: 2, text: 'Read chapter 04 — Behavioural science', due: 'Tomorrow', done: false, tone: 'orange' },
  { id: 3, text: 'Reply to project group', due: 'Fri, Nov 21', done: true, tone: 'blue' },
]

const courses = [
  { code: 'DES 214', name: 'Human-Centered Design', instructor: 'Prof. Mira Kapoor', room: 'Design Studio · Block C', next: '11:00 AM', days: 'Mon · Wed · Thu', progress: 72, tone: 'sage' },
  { code: 'CSE 302', name: 'Data Structures & Algorithms', instructor: 'Dr. Arjun Mehta', room: 'Lecture Hall 2', next: '2:00 PM', days: 'Tue · Thu · Fri', progress: 64, tone: 'blue' },
  { code: 'PSY 118', name: 'Behavioural Science', instructor: 'Prof. Leena Rao', room: 'Humanities 204', next: 'Tomorrow · 9:30 AM', days: 'Mon · Wed · Fri', progress: 86, tone: 'peach' },
  { code: 'MAT 221', name: 'Probability & Statistics', instructor: 'Dr. Neel Shah', room: 'Science Building · 105', next: 'Tomorrow · 1:00 PM', days: 'Tue · Wed · Fri', progress: 58, tone: 'lilac' },
]

const initialGroups = [
  { id: 'design', name: 'Design Collective', category: 'CREATIVE PRACTICE', members: 86, description: 'A home for sketching, critique, and making ideas real.', tone: 'sage', icon: Sparkles, joined: true },
  { id: 'builders', name: 'Campus Builders', category: 'TECH & MAKERS', members: 124, description: 'Students shipping small projects and learning together.', tone: 'blue', icon: Activity, joined: false },
  { id: 'green', name: 'Green Campus Crew', category: 'SUSTAINABILITY', members: 58, description: 'More shade, less waste, and a campus that grows.', tone: 'mint', icon: Compass, joined: false },
]

const initialPosts = [
  { id: 1, author: 'Rhea Nair', group: 'Design Collective', time: '18 min ago', title: 'Anyone up for a quick poster critique before studio?', body: 'I’m polishing the campus garden event poster. Looking for two fresh pairs of eyes around 4 in the Design Hub.', replies: 6, applauded: false, initials: 'RN', tone: 'peach' },
  { id: 2, author: 'Dev Malhotra', group: 'Campus Builders', time: '1 hr ago', title: 'Prototype night is back this Friday', body: 'Bring a rough idea, a laptop, or just curiosity. We’ll pair up and make something small by the end of the evening.', replies: 12, applauded: true, initials: 'DM', tone: 'blue' },
  { id: 3, author: 'Ananya Bose', group: 'Green Campus Crew', time: '3 hrs ago', title: 'Seedling swap at the community garden', body: 'We have basil, marigold, and a few tomato seedlings ready to find a new home. Drop by after class on Saturday.', replies: 3, applauded: false, initials: 'AB', tone: 'sage' },
]

const campusPlaces = [
  { id: 'library', name: 'Northstar Library', kind: 'Study', detail: 'Quiet study floors, group rooms, and the campus archive.', hours: 'Open until 10:00 PM', icon: BookOpen, x: 22, y: 28 },
  { id: 'design', name: 'Design Hub · Block C', kind: 'Learning', detail: 'Studios, critique rooms, and the materials workshop.', hours: 'Open until 8:00 PM', icon: GraduationCap, x: 56, y: 21 },
  { id: 'commons', name: 'Student Commons', kind: 'Gather', detail: 'Food court, student services, and places to meet between classes.', hours: 'Open until 9:00 PM', icon: Users, x: 72, y: 50 },
  { id: 'garden', name: 'Community Garden', kind: 'Outdoors', detail: 'A calm green space tended by the Green Campus Crew.', hours: 'Open all day', icon: Sparkles, x: 39, y: 68 },
  { id: 'amphi', name: 'Open-air Amphitheatre', kind: 'Gather', detail: 'Performances, film nights, and campus-wide gatherings.', hours: 'Open until 10:00 PM', icon: MessageCircle, x: 82, y: 78 },
]

function App() {
  const [active, setActive] = useState('Overview')
  const [search, setSearch] = useState('')
  const [events, setEvents] = useState(initialEvents)
  const [tasks, setTasks] = useState(initialTasks)
  const [groups, setGroups] = useState(initialGroups)
  const [posts, setPosts] = useState(initialPosts)
  const [toast, setToast] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [newTask, setNewTask] = useState('')
  const [period, setPeriod] = useState('This week')
  const [eventCategory, setEventCategory] = useState('All events')
  const [classView, setClassView] = useState('Today')
  const [postDraft, setPostDraft] = useState('')
  const [selectedPlaceId, setSelectedPlaceId] = useState('library')

  const filteredEvents = useMemo(() => events.filter(event => {
    const matchesSearch = `${event.title} ${event.category} ${event.place}`.toLowerCase().includes(search.toLowerCase())
    return matchesSearch && (eventCategory === 'All events' || event.category === eventCategory.toUpperCase())
  }), [events, eventCategory, search])

  const flash = message => {
    setToast(message)
    window.clearTimeout(window.__campusToast)
    window.__campusToast = window.setTimeout(() => setToast(''), 2400)
  }
  const navigate = page => {
    setActive(page)
    setSearch('')
    setEventCategory('All events')
    setMobileOpen(false)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }
  const toggleJoin = id => setEvents(items => items.map(event => event.id === id ? { ...event, joined: !event.joined } : event))
  const toggleTask = id => setTasks(items => items.map(task => task.id === id ? { ...task, done: !task.done } : task))
  const toggleGroup = id => setGroups(items => items.map(group => group.id === id ? { ...group, joined: !group.joined } : group))
  const addTask = event => {
    event.preventDefault()
    const text = newTask.trim()
    if (!text) return
    setTasks(items => [...items, { id: Date.now(), text, due: 'Added just now', done: false, tone: 'green' }])
    setNewTask('')
    setShowAdd(false)
    flash('Task added to your day')
  }
  const addPost = event => {
    event.preventDefault()
    const body = postDraft.trim()
    if (!body) return
    setPosts(items => [{ id: Date.now(), author: 'Aditya Sharma', group: 'Design Collective', time: 'Just now', title: body, body: 'Shared with the campus community.', replies: 0, applauded: false, initials: 'AS', tone: 'sage' }, ...items])
    setPostDraft('')
    flash('Your post is up')
  }
  const toggleApplause = id => setPosts(items => items.map(post => post.id === id ? { ...post, applauded: !post.applauded } : post))

  const pageHeading = {
    Overview: ['A good day to make it count.', 'Here’s what’s happening around your campus today.'],
    'My classes': ['A clear view of your classes.', 'Your courses, today’s schedule, and what’s coming up.'],
    'Campus events': ['Find your next campus moment.', 'Explore what’s happening and save a place for yourself.'],
    Community: ['Good things happen together.', 'Meet your people, share a thought, and find a group.'],
    'Campus map': ['Get to know your campus.', 'A quick guide to the places where your day happens.'],
    'Help & support': ['We’re here to help.', 'Find quick answers or get in touch with your student support team.'],
  }[active]

  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Activity size={20} strokeWidth={2.4}/></div><div className="brand-name">campus<span>pulse</span><small>YOUR CAMPUS, IN SYNC</small></div><button className="mobile-close icon-button" onClick={() => setMobileOpen(false)} aria-label="Close menu"><X size={18}/></button></div>
      <button className="workspace-switch" onClick={() => flash('Northstar University workspace')}><div className="campus-seal">N</div><div className="workspace-copy"><strong>Northstar University</strong><span>Student workspace</span></div><ChevronDown size={15} className="muted"/></button>
      <div className="side-label">YOUR SPACE</div>
      <nav className="side-nav" aria-label="Main navigation">{navItems.map(({ label, icon: Icon, badge }) => <button key={label} className={`nav-item ${active === label ? 'selected' : ''}`} aria-current={active === label ? 'page' : undefined} onClick={() => navigate(label)}><Icon size={17}/><span>{label}</span>{badge && <em>{badge}</em>}</button>)}</nav>
      <div className="side-label discover-label">DISCOVER</div>
      <nav className="side-nav" aria-label="More navigation"><button className={`nav-item ${active === 'Campus map' ? 'selected' : ''}`} onClick={() => navigate('Campus map')}><Compass size={17}/><span>Campus map</span></button><button className={`nav-item ${active === 'Help & support' ? 'selected' : ''}`} onClick={() => navigate('Help & support')}><CircleHelp size={17}/><span>Help & support</span></button></nav>
      <div className="sidebar-bottom"><div className="week-card"><div className="week-top"><span>YOUR WEEK</span><span className="week-spark">✳</span></div><strong>Looking good!</strong><p>You’re right on track with your classes this week.</p><div className="week-progress"><i/></div><div className="week-foot"><span>4 of 5 classes</span><span>80%</span></div></div><button className="profile-row" onClick={() => flash('Profile settings opened')}><div className="avatar avatar-me">AS</div><div><strong>Aditya Sharma</strong><span>Computer Science · Year 2</span></div><MoreHorizontal size={17} className="muted"/></button></div>
    </aside>
    {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close navigation"/>}

    <main className="main-content">
      <header className="topbar"><button className="icon-button menu-trigger" onClick={() => setMobileOpen(true)} aria-label="Open menu"><Menu size={19}/></button><div className="breadcrumb">Your space <span>/</span> <strong>{active}</strong></div><div className="top-actions"><label className="search-box"><Search size={16}/><input aria-label="Search campus events" value={search} onChange={event => setSearch(event.target.value)} placeholder={active === 'Campus events' ? 'Search events...' : 'Search anything...'}/><kbd>⌘ K</kbd></label><button className="icon-button notification" aria-label="Notifications" onClick={() => flash('You’re all caught up!')}><Bell size={18}/><i/></button><div className="avatar avatar-top">AS</div></div></header>

      <div className="page-wrap">
        <section className="welcome-row"><div><div className="eyebrow"><span className="sun-dot"/> THURSDAY, NOVEMBER 19, 2026</div><h1>{pageHeading[0]}</h1><p>{pageHeading[1]}</p></div><button className="date-pill" onClick={() => flash('Showing today · November 19')}><CalendarDays size={16}/> Thu, Nov 19 <ChevronDown size={14}/></button></section>
        {active === 'Overview' && <OverviewPage events={filteredEvents} tasks={tasks} period={period} setPeriod={setPeriod} toggleJoin={toggleJoin} toggleTask={toggleTask} navigate={navigate} setShowAdd={setShowAdd}/>}
        {active === 'My classes' && <ClassesPage classView={classView} setClassView={setClassView} flash={flash}/>}
        {active === 'Campus events' && <EventsPage events={filteredEvents} category={eventCategory} setCategory={setEventCategory} toggleJoin={toggleJoin}/>}
        {active === 'Community' && <CommunityPage groups={groups} posts={posts} toggleGroup={toggleGroup} toggleApplause={toggleApplause} postDraft={postDraft} setPostDraft={setPostDraft} addPost={addPost} flash={flash}/>}
        {active === 'Campus map' && <CampusMapPage selectedPlaceId={selectedPlaceId} setSelectedPlaceId={setSelectedPlaceId}/>}
        {active === 'Help & support' && <HelpPage flash={flash}/>}
        <footer className="page-footer"><span>Made for campus life <span className="footer-heart">✳</span></span><span>CampusPulse <b>·</b> Finding your rhythm, together.</span></footer>
      </div>
    </main>

    {showAdd && <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) setShowAdd(false) }}><form className="task-modal" onSubmit={addTask}><button type="button" className="modal-close icon-button" onClick={() => setShowAdd(false)} aria-label="Close"><X size={18}/></button><div className="section-kicker">CLEAR YOUR HEAD</div><h3>Add a task</h3><p>One small step is still a step.</p><input autoFocus value={newTask} onChange={event => setNewTask(event.target.value)} placeholder="What’s on your mind?"/><button className="modal-submit" type="submit">Add to my list <ArrowRight size={15}/></button></form></div>}
    {toast && <div className="toast" role="status"><span><Check size={14}/></span>{toast}</div>}
  </div>
}

function OverviewPage({ events, tasks, period, setPeriod, toggleJoin, toggleTask, navigate, setShowAdd }) {
  const currentData = period === 'This week' ? chartData : chartData.map((day, index) => ({ ...day, value: Math.max(18, day.value + (index % 2 ? 9 : -7)) }))
  return <div className="destination-page overview-page">
    <section className="hero-banner"><div className="hero-copy"><div className="hero-tag"><Sparkles size={13}/> YOUR THURSDAY RESET</div><h2>A little progress<br/>goes a <em>long way.</em></h2><p>Three things on your calendar today. Plenty of room to make it yours.</p><button className="hero-button" onClick={() => document.getElementById('today-events')?.scrollIntoView({ behavior: 'smooth' })}>See what’s happening <ArrowRight size={15}/></button></div><div className="hero-art" aria-hidden="true"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="hero-sun"/><div className="hero-building"><div className="building-roof"/><div className="building-face"><i/><i/><i/><i/><i/><i/></div><div className="building-base"/></div><div className="hero-tree tree-left"><i/><b/></div><div className="hero-tree tree-right"><i/><b/></div><div className="hero-ground"/><div className="hero-bird bird-one">⌁</div><div className="hero-bird bird-two">⌁</div><span className="art-spark spark-one">✳</span><span className="art-spark spark-two">✳</span></div><div className="hero-count"><span className="count-dot"/> CAMPUS IS ALIVE <b>·</b> 24°</div></section>
    <section className="stats-grid"><StatCard icon={BookOpen} label="CLASSES TODAY" value="3" note="Next starts at 11:00 AM" tone="sage"/><StatCard icon={CalendarDays} label="UPCOMING EVENTS" value="8" note="2 you’ve saved" tone="peach"/><StatCard icon={Users} label="YOUR COMMUNITY" value="142" note="12 new conversations" tone="lilac"/></section>
    <section className="content-grid">
      <div className="events-panel panel" id="today-events"><div className="panel-heading"><div><div className="section-kicker">MAKE IT A DAY</div><h3>Happening around you <span className="live-pill"><i/> LIVE</span></h3></div><button className="text-link" onClick={() => navigate('Campus events')}>All events <ArrowRight size={15}/></button></div><div className="event-list">{events.length ? events.slice(0, 3).map(event => <EventCard key={event.id} event={event} onJoin={() => toggleJoin(event.id)}/>) : <div className="empty-state">No events match your search. Try another search.</div>}</div><button className="events-footer" onClick={() => navigate('Campus events')}>Explore all campus events <ArrowRight size={15}/></button></div>
      <div className="right-column"><div className="activity-panel panel"><div className="panel-heading compact"><div><div className="section-kicker">LITTLE WINS ADD UP</div><h3>Your activity</h3></div><button className="period-select" onClick={() => setPeriod(period === 'This week' ? 'This month' : 'This week')}>{period}<ChevronDown size={13}/></button></div><div className="activity-number">7.4 <span>hrs</span><b><ArrowUpRight size={13}/> 12%</b></div><div className="activity-caption">focused this week <span>vs. last week</span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={currentData} margin={{ top: 8, right: 4, bottom: 0, left: -24 }}><defs><linearGradient id="activityFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#71a98b" stopOpacity={0.22}/><stop offset="100%" stopColor="#71a98b" stopOpacity={0}/></linearGradient></defs><CartesianGrid vertical={false} stroke="#eef0e9" strokeDasharray="3 4"/><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#9a9e96' }} dy={8}/><Area type="monotone" dataKey="value" stroke="#5c9979" strokeWidth={2.5} fill="url(#activityFill)" dot={false} activeDot={{ r: 4, fill: '#fff', stroke: '#5c9979', strokeWidth: 2 }}/></AreaChart></ResponsiveContainer></div></div>
        <div className="tasks-panel panel"><div className="panel-heading compact"><div><div className="section-kicker">ON YOUR MIND</div><h3>Today’s list <span className="task-count">{tasks.filter(task => !task.done).length}</span></h3></div><button className="add-task-button" onClick={() => setShowAdd(true)} aria-label="Add task"><Plus size={17}/></button></div><div className="task-list">{tasks.map(task => <button key={task.id} className={`task-row ${task.done ? 'task-done' : ''}`} onClick={() => toggleTask(task.id)}><span className={`task-check ${task.done ? 'checked' : ''}`}>{task.done && <Check size={12}/>}</span><span className="task-main"><strong>{task.text}</strong><small><i className={`due-dot ${task.tone}`}/>{task.due}</small></span></button>)}</div><button className="task-footer" onClick={() => setShowAdd(true)}>Add a task <ArrowRight size={14}/></button></div>
      </div>
    </section>
  </div>
}

function ClassesPage({ classView, setClassView, flash }) {
  return <div className="destination-page">
    <section className="page-toolbar"><div><div className="section-kicker">YOUR LEARNING SPACE</div><h2>Four courses, one clear plan.</h2></div><div className="segmented-control" role="group" aria-label="Class schedule view">{['Today', 'This week'].map(view => <button key={view} className={classView === view ? 'active' : ''} onClick={() => setClassView(view)}>{view}</button>)}</div></section>
    <section className="class-summary-grid"><div className="summary-tile"><span>CLASSES TODAY</span><strong>3</strong><small>Next class begins at 11:00 AM</small></div><div className="summary-tile"><span>ATTENDANCE</span><strong>92%</strong><small>Across all four courses</small></div><div className="summary-tile"><span>UP NEXT</span><strong className="summary-course">Human-Centered Design</strong><small><Clock3 size={13}/> 11:00 AM <b>·</b> Design Studio</small></div></section>
    <section className="schedule-panel panel"><div className="panel-heading"><div><div className="section-kicker">{classView === 'Today' ? 'THURSDAY · NOV 19' : 'WEEK OF NOV 16'}</div><h3>{classView === 'Today' ? 'Today’s schedule' : 'Your weekly schedule'}</h3></div><button className="text-link" onClick={() => flash('Schedule downloaded for offline reference')}>Export schedule <ArrowRight size={15}/></button></div>
      <div className="schedule-list">{(classView === 'Today' ? [courses[0], courses[1], courses[3]] : courses).map((course, index) => <article className="schedule-row" key={course.code}><div className="schedule-time"><strong>{classView === 'Today' ? ['11:00 AM', '2:00 PM', '4:00 PM'][index] : course.next}</strong><span>{classView === 'Today' ? ['12:15 PM', '3:15 PM', '5:00 PM'][index] : course.days}</span></div><div className={`course-mark ${course.tone}`}><GraduationCap size={19}/></div><div className="schedule-course"><span>{course.code}</span><h4>{course.name}</h4><p>{course.instructor} <b>·</b> <MapPin size={12}/> {course.room}</p></div><span className={`class-status ${index === 0 && classView === 'Today' ? 'status-soon' : ''}`}>{index === 0 && classView === 'Today' ? 'UP NEXT' : 'ON CAMPUS'}</span></article>)}</div>
    </section>
    <section className="course-section"><div className="panel-heading"><div><div className="section-kicker">FALL SEMESTER · 2026</div><h3>Your courses</h3></div><span className="course-total">4 courses</span></div><div className="course-grid">{courses.map(course => <article className="course-card panel" key={course.code}><div className="course-card-top"><span className={`course-mark ${course.tone}`}><BookOpen size={17}/></span><span>{course.code}</span><button className="icon-button" aria-label={`More options for ${course.name}`} onClick={() => flash(`${course.name} course options`)}><MoreHorizontal size={17}/></button></div><h4>{course.name}</h4><p>{course.instructor}</p><div className="course-progress-label"><span>Semester progress</span><strong>{course.progress}%</strong></div><div className="course-progress"><i style={{ width: `${course.progress}%` }}/></div><div className="course-card-footer"><span><MapPin size={12}/>{course.room}</span><button onClick={() => flash(`Opened ${course.name} details`)}>Details <ArrowRight size={13}/></button></div></article>)}</div></section>
  </div>
}

function EventsPage({ events, category, setCategory, toggleJoin }) {
  const categories = ['All events', 'Academics', 'Culture', 'Community', 'Wellness']
  return <div className="destination-page">
    <section className="events-feature"><div><div className="hero-tag"><Sparkles size={13}/> AROUND NORTHSTAR</div><h2>Make room for something<br/><em>unexpected.</em></h2><p>From studio sessions to starlit performances, there’s a little something for every kind of day.</p></div><div className="event-feature-art"><div className="feature-orbit"/><div className="feature-orbit small"/><div className="feature-sun"/><span>✳</span></div></section>
    <section className="event-browser"><div className="event-filter-row"><div><div className="section-kicker">THE CAMPUS CALENDAR</div><h3>Upcoming events <span className="task-count">{events.length}</span></h3></div><div className="event-filter-list" role="group" aria-label="Filter events">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div></div>
      <div className="event-grid">{events.map(event => <article className="event-feature-card panel" key={event.id}><div className={`event-feature-icon ${event.color}`}><event.icon size={20}/></div><div className="event-meta"><span>{event.category}</span><b>·</b><span>{event.day}</span></div><h4>{event.title}</h4><p><MapPin size={13}/>{event.place}</p><p><Clock3 size={13}/>{event.time}</p><button className={`join-button ${event.joined ? 'joined' : ''}`} onClick={() => toggleJoin(event.id)}>{event.joined ? <><Check size={13}/> You’re going</> : 'Save my place'}</button></article>)}</div>
      {events.length === 0 && <div className="empty-state event-empty">No events match your search. Try a different phrase or category.</div>}
    </section>
  </div>
}

function CommunityPage({ groups, posts, toggleGroup, toggleApplause, postDraft, setPostDraft, addPost, flash }) {
  return <div className="destination-page community-page">
    <section className="community-highlight"><div className="community-highlight-copy"><div className="hero-tag"><Users size={13}/> FIND YOUR PEOPLE</div><h2>Belong to something<br/><em>good.</em></h2><p>Find a crew for the things you love, and the things you haven’t tried yet.</p><span><i/> 142 students active this week</span></div><div className="community-orbit" aria-hidden="true"><div className="orbit-avatar orbit-avatar-one">RN</div><div className="orbit-avatar orbit-avatar-two">DM</div><div className="orbit-avatar orbit-avatar-three">AB</div><div className="orbit-core"><Users size={25}/></div></div></section>
    <section className="community-group-section"><div className="panel-heading"><div><div className="section-kicker">SMALL GROUPS, SHARED INTERESTS</div><h3>Find your circle</h3></div><button className="text-link" onClick={() => flash('You’re viewing all campus groups')}>Browse groups <ArrowRight size={15}/></button></div><div className="group-grid">{groups.map(group => <article className="group-card panel" key={group.id}><div className="group-card-top"><span className={`group-icon ${group.tone}`}><group.icon size={19}/></span><span className="group-members"><Users size={13}/>{group.members + (group.joined ? 1 : 0)}</span></div><div className="section-kicker">{group.category}</div><h4>{group.name}</h4><p>{group.description}</p><button className={`group-join ${group.joined ? 'is-joined' : ''}`} onClick={() => toggleGroup(group.id)}>{group.joined ? <><Check size={14}/> Joined</> : <><Plus size={14}/> Join group</>}</button></article>)}</div></section>
    <section className="community-feed"><div className="feed-main"><div className="panel-heading"><div><div className="section-kicker">FROM YOUR CAMPUS</div><h3>Community board</h3></div><span className="live-pill"><i/> LIVE</span></div><form className="post-composer" onSubmit={addPost}><div className="avatar avatar-me">AS</div><label><span className="sr-only">Share with the community</span><input value={postDraft} onChange={event => setPostDraft(event.target.value)} placeholder="Share an idea, ask a question..."/></label><button type="submit" aria-label="Post to community"><ArrowRight size={16}/></button></form><div className="post-list">{posts.map(post => <article className="community-post" key={post.id}><div className={`avatar post-avatar ${post.tone}`}>{post.initials}</div><div className="post-content"><div className="post-byline"><strong>{post.author}</strong><span>{post.time}</span><b>·</b><span>{post.group}</span></div><h4>{post.title}</h4><p>{post.body}</p><div className="post-actions"><button className={post.applauded ? 'applauded' : ''} onClick={() => toggleApplause(post.id)}><Sparkles size={14}/>{post.applauded ? 'Applauded' : 'Applaud'}</button><button onClick={() => flash(`${post.replies} replies · discussion opened`)}><MessageCircle size={14}/>{post.replies} replies</button></div></div></article>)}</div></div>
      <aside className="community-aside panel"><div className="section-kicker">THIS WEEK</div><h3>Little ways to show up</h3><div className="community-agenda"><div><span>THU</span><b>Poster critique</b><small>Design Collective · 4 PM</small></div><div><span>FRI</span><b>Prototype night</b><small>Campus Builders · 6 PM</small></div><div><span>SAT</span><b>Garden morning</b><small>Green Campus Crew · 9 AM</small></div></div><button className="task-footer" onClick={() => flash('All community meetups are shown on the events page')}>See campus events <ArrowRight size={14}/></button></aside>
    </section>
  </div>
}

function CampusMapPage({ selectedPlaceId, setSelectedPlaceId }) {
  const selectedPlace = campusPlaces.find(place => place.id === selectedPlaceId) ?? campusPlaces[0]
  return <div className="destination-page campus-map-page">
    <section className="map-intro panel"><div><div className="section-kicker">NORTHSTAR UNIVERSITY · MAIN CAMPUS</div><h2>Find your next stop.</h2><p>Choose a marker to see a little more about each place. Map illustration is for orientation.</p></div><div className="map-legend"><span><i className="legend-study"/> Study</span><span><i className="legend-gather"/> Gather</span><span><i className="legend-outdoors"/> Outdoors</span></div></section>
    <section className="map-layout"><div className="campus-map-canvas" aria-label="Illustrated campus map">
      <div className="map-lawn lawn-one"/><div className="map-lawn lawn-two"/><div className="map-road road-one"/><div className="map-road road-two"/><div className="map-path path-one"/><div className="map-path path-two"/>
      <div className="map-building building-library">LIBRARY</div><div className="map-building building-hub">DESIGN HUB</div><div className="map-building building-commons">COMMONS</div><div className="map-building building-stage">AMPHI</div><div className="map-garden-label">COMMUNITY<br/>GARDEN</div>
      {campusPlaces.map(place => <button key={place.id} className={`map-marker ${selectedPlaceId === place.id ? 'is-active' : ''}`} style={{ left: `${place.x}%`, top: `${place.y}%` }} onClick={() => setSelectedPlaceId(place.id)} aria-label={`Show ${place.name}`} aria-pressed={selectedPlaceId === place.id}><span>{place.name}</span></button>)}
      <div className="map-north">N <span>↑</span></div>
    </div><aside className="map-place-list panel"><div className="section-kicker">PLACES AROUND YOU</div><div className="map-place-items">{campusPlaces.map(place => { const Icon = place.icon; return <button key={place.id} className={`map-place-row ${selectedPlaceId === place.id ? 'active' : ''}`} onClick={() => setSelectedPlaceId(place.id)}><span className="map-place-icon"><Icon size={16}/></span><span><strong>{place.name}</strong><small>{place.kind} <b>·</b> {place.hours}</small></span><ArrowRight size={14}/></button> })}</div><div className="place-detail"><span className="section-kicker">SELECTED PLACE</span><h3>{selectedPlace.name}</h3><p>{selectedPlace.detail}</p><span className="place-hours"><Clock3 size={13}/>{selectedPlace.hours}</span></div></aside></section>
    <p className="map-disclaimer">CampusPulse map is a demo illustration. Check campus signage for accessibility routes and live opening information.</p>
  </div>
}

function HelpPage({ flash }) {
  const [openQuestion, setOpenQuestion] = useState(0)
  const questions = [
    ['How do I save a campus event?', 'Open Campus events and choose Save my place. Your RSVP is reflected as “You’re going” in this demo.'],
    ['Can I add my own class?', 'This MVP shows a sample course schedule. Course enrollment and syncing with a university timetable are planned for a later version.'],
    ['Will my tasks and RSVPs be saved?', 'This demo keeps interactions in the current browser session. Refreshing the page resets the sample activity.'],
    ['How do I get help from my campus?', 'Use the contact action below to reach the student support team. For urgent campus safety concerns, contact your university’s local emergency service.'],
  ]
  return <div className="destination-page help-page">
    <section className="help-contact panel"><div className="help-contact-icon"><MessageCircle size={20}/></div><div><div className="section-kicker">STUDENT SUPPORT</div><h2>A real person is a good next step.</h2><p>Questions about classes, campus access, or student services? The Northstar support team can point you in the right direction.</p></div><button className="hero-button" onClick={() => flash('This demo is not connected to a live university support desk.')}>Email student support <ArrowRight size={15}/></button></section>
    <section className="help-faq panel"><div className="section-kicker">QUICK ANSWERS</div><h3>Frequently asked</h3><div className="faq-list">{questions.map(([question, answer], index) => <div className="faq-item" key={question}><button aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}><span>{question}</span><Plus size={15}/></button>{openQuestion === index && <p>{answer}</p>}</div>)}</div></section>
    <section className="help-feedback"><span>Found what you needed?</span><button onClick={() => flash('Thanks for the feedback!')}>Yes, thanks <Check size={14}/></button></section>
  </div>
}

function StatCard({ icon: Icon, label, value, note, tone }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}><Icon size={17}/></div><div className="stat-copy"><span>{label}</span><div><strong>{value}</strong><small>{note}</small></div></div><ArrowUpRight size={15} className="stat-arrow"/></div>
}

function EventCard({ event, onJoin }) {
  const Icon = event.icon
  return <article className="event-card"><div className={`event-icon ${event.color}`}><Icon size={18}/></div><div className="event-info"><div className="event-meta"><span>{event.category}</span><b>·</b><span>{event.day}</span></div><h4>{event.title}</h4><div className="event-sub"><span><MapPin size={12}/>{event.place}</span><span><Clock3 size={12}/>{event.time}</span></div></div><button className={`join-button ${event.joined ? 'joined' : ''}`} onClick={onJoin}>{event.joined ? <><Check size={13}/> Going</> : 'Join'}</button></article>
}

export default App
