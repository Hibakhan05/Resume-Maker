function signup() {
  let email = document.getElementById('signupUserEmail').value.trim()
  let password = document.getElementById('signupPassword').value.trim()
 
  if (!email || !password) {
    Swal.fire('Oops!', 'Please enter both email and password', 'warning')
    return
  }
 
  let users = JSON.parse(localStorage.getItem('users')) || []
 
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      Swal.fire({ title: 'Oops!', text: 'This email is already registered', icon: 'error' })
      return
    }
  }
 
  users.push({ email: email, password: password })
  localStorage.setItem('users', JSON.stringify(users))
 
  Swal.fire({ title: 'Success!', text: 'Your account has been created!', icon: 'success' })
  showLogin()
}
 
function login() {
  let email = document.getElementById('loginUserEmail').value.trim()
  let password = document.getElementById('loginPassword').value.trim()
 
  if (!email || !password) {
    Swal.fire({ title: 'Oops!', text: 'Please enter both email and password', icon: 'warning' })
    return
  }
 
  let users = JSON.parse(localStorage.getItem('users')) || []
  let foundUser = null
 
  for (let i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      foundUser = users[i]
      break
    }
  }
 
  if (foundUser) {
    localStorage.setItem('loggedInUser', foundUser.email)
    showApp()
  } else {
    Swal.fire('Error!', 'Email or password is incorrect', 'error')
  }
}
 
function logout() {
  localStorage.removeItem('loggedInUser')
  showAuth()
}
 
function showApp() {
  document.getElementById('authSection').style.display = 'none'
  document.getElementById('appSection').style.display = 'block'
  let user = localStorage.getItem('loggedInUser')
  document.getElementById('welcomeUser').innerText = 'Hi, ' + user + '!'
  render()
}
 
function showAuth() {
  document.getElementById('authSection').style.display = 'flex'
  document.getElementById('appSection').style.display = 'none'
  document.getElementById('welcomeUser').innerText = ''
}
 
function showSignup() {
  document.getElementById('loginForm').style.display = 'none'
  document.getElementById('signupForm').style.display = 'block'
}
 
function showLogin() {
  document.getElementById('signupForm').style.display = 'none'
  document.getElementById('loginForm').style.display = 'block'
}
 
let loggedInUser = localStorage.getItem('loggedInUser')
if (loggedInUser) {
  showApp()
} else {
  showAuth()
} 
function showSection(sectionName) {
  document.querySelectorAll('.section').forEach(sec => {
    sec.style.display = 'none'
    sec.classList.remove('visible')
  })
 
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active')
  })
 
  let target = document.getElementById(sectionName)
  target.style.display = 'block'
  target.classList.add('visible')
 
  document.querySelector(`[data-sec="${sectionName.replace('sec-', '')}"]`).classList.add('active')
}
 
function addEntry(type) {
  let container = document.getElementById(type + '-entries')
  let count = container.querySelectorAll('.entry-card').length + 1
  let entryHTML = ''
 
  if (type === 'exp') {
    entryHTML = `
      <div class="entry-card">
        <div class="entry-top">
          <span class="entry-label">POSITION ${count}</span>
          <span class="remove-btn" onclick="this.parentElement.parentElement.remove(); render()"> Remove</span>
        </div>
        <div class="field"><label>JOB TITLE</label><input placeholder="e.g. Senior Designer" oninput="render()"/></div>
        <div class="field"><label>COMPANY</label><input placeholder="e.g. Google" oninput="render()"/></div>
        <div class="row2">
          <div class="field"><label>FROM</label><input placeholder="Jan 2022" oninput="render()"/></div>
          <div class="field"><label>TO</label><input placeholder="Present" oninput="render()"/></div>
        </div>
        <div class="field"><label>DESCRIPTION</label><textarea rows="4" placeholder="Key responsibilities..." oninput="render()"></textarea></div>
      </div>`
 
  } else if (type === 'edu') {
    entryHTML = `
      <div class="entry-card">
        <div class="entry-top">
          <span class="entry-label">EDUCATION ${count}</span>
          <span class="remove-btn" onclick="this.parentElement.parentElement.remove(); render()"> Remove</span>
        </div>
        <div class="field"><label>DEGREE</label><input placeholder="e.g. Bachelor of Computer Science" oninput="render()"/></div>
        <div class="field"><label>INSTITUTION</label><input placeholder="e.g. Harvard University" oninput="render()"/></div>
        <div class="row2">
          <div class="field"><label>FROM</label><input placeholder="2018" oninput="render()"/></div>
          <div class="field"><label>TO</label><input placeholder="2022" oninput="render()"/></div>
        </div>
        <div class="field"><label>DESCRIPTION</label><textarea rows="3" placeholder="Achievements, GPA, activities..." oninput="render()"></textarea></div>
      </div>`
 
  } else if (type === 'lang') {
    entryHTML = `
      <div class="entry-card">
        <div class="entry-top">
          <span class="entry-label">LANGUAGE ${count}</span>
          <span class="remove-btn" onclick="this.parentElement.parentElement.remove(); render()"> Remove</span>
        </div>
        <div class="row2">
          <div class="field"><label>LANGUAGE</label><input placeholder="e.g. English" oninput="render()"/></div>
          <div class="field"><label>LEVEL</label>
            <select onchange="render()">
              <option>Native</option>
              <option>Fluent</option>
              <option>Advanced</option>
              <option>Intermediate</option>
              <option>Basic</option>
            </select>
          </div>
        </div>
      </div>`
  }
 
  container.insertAdjacentHTML('beforeend', entryHTML)
}
  
function selectTemplate(el) {
  document.querySelectorAll('.tpl-card').forEach(c => c.classList.remove('selected'))
  el.classList.add('selected')
  render()
}
 
function selectColor(el) {
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'))
  el.classList.add('selected')
  document.getElementById('custom-color').value = el.dataset.color
  render()
}
 
function applyCustomColor(value) {
  document.querySelectorAll('.swatch').forEach(s => s.classList.remove('selected'))
  render()
}
 
function clearAll() {
  Swal.fire({
    title: 'Clear everything?',
    text: 'Everything will be deleted!',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Yes, clear it',
    cancelButtonText: 'No'
  }).then(result => {
    if (result.isConfirmed) {
      document.querySelectorAll('input:not([type="color"]), textarea').forEach(el => el.value = '')
      render()
    }
  })
} 
function getColor() {
  return document.querySelector('.swatch.selected')?.dataset.color
    || document.getElementById('custom-color')?.value
    || '#0f0e0d'
} 
function render() {
  let name     = document.getElementById('f-name')?.value || 'Your Name'
  let title    = document.getElementById('f-title')?.value || 'YOUR JOB TITLE'
  let email    = document.getElementById('f-email')?.value || ''
  let phone    = document.getElementById('f-phone')?.value || ''
  let location = document.getElementById('f-location')?.value || ''
  let website  = document.getElementById('f-website')?.value || ''
  let summary  = document.getElementById('f-summary')?.value || ''
 
  let tpl   = document.querySelector('.tpl-card.selected')?.dataset.tpl || 'classic'
  let color = getColor()
 
  let sheet = document.getElementById('cv-sheet')
  if (!sheet) return
 
  sheet.className = `tpl-${tpl}`
  sheet.style.setProperty('--accent', color)
 
  let headerStyle = ''
  let nameStyle   = ''
  let titleStyle  = ''
  let contactStyle = ''
 
  if (tpl === 'classic') {
    headerStyle  = `background:${color}; color:white; padding:36px 40px;`
    nameStyle    = `font-style:italic;`
    titleStyle   = `opacity:0.8;`
    contactStyle = ``
  } else if (tpl === 'modern') {
    headerStyle  = `background:#fff; color:#222; border-left:6px solid ${color}; padding:30px 40px;`
    nameStyle    = `font-style:normal; color:#222;`
    titleStyle   = `color:#666;`
    contactStyle = `color:#555;`
  } else if (tpl === 'minimal') {
    headerStyle  = `background:#fff; color:#222; text-align:center; border-bottom:1px solid #ddd; padding:30px 40px;`
    nameStyle    = `font-style:italic; font-size:2rem; color:#222;`
    titleStyle   = `color:#999;`
    contactStyle = `justify-content:center; color:#666;`
  }
 
  let sectionTitleStyle = tpl === 'minimal'
    ? `color:${color}; border-bottom:1px solid #ddd; font-weight:400;`
    : `color:${color};`
 
  sheet.innerHTML = `
    <div class="cv-header" style="${headerStyle}">
      <div class="cv-name" style="${nameStyle}">${name}</div>
      <div class="cv-title" style="${titleStyle}">${title}</div>
      <div class="cv-contact" style="${contactStyle}">
        ${email    ? `<span>✉ ${email}</span>`    : ''}
        ${phone    ? `<span>✆ ${phone}</span>`    : ''}
        ${location ? `<span>📍 ${location}</span>` : ''}
        ${website  ? `<span>🔗 ${website}</span>`  : ''}
      </div>
    </div>
 
    <div class="cv-body">
      ${summary ? `
        <div class="cv-section">
          <div class="cv-section-title" style="${sectionTitleStyle}">Summary</div>
          <p class="cv-text">${summary}</p>
        </div>` : ''}
 
      ${getExpHTML(color, sectionTitleStyle)}
      ${getEducationHTML(color, sectionTitleStyle)}
      ${getSkillsHTML(color, sectionTitleStyle)}
      ${getLangHTML(color, sectionTitleStyle)}
    </div>
  `
} 
function getExpHTML(color, titleStyle) {
  let cards = document.querySelectorAll('#exp-entries .entry-card')
  if (cards.length === 0) return ''
 
  let html = `<div class="cv-section">
    <div class="cv-section-title" style="${titleStyle}">Experience</div>`
 
  cards.forEach(card => {
    let inputs   = card.querySelectorAll('input')
    let desc     = card.querySelector('textarea')?.value || ''
    let jobTitle = inputs[0]?.value || ''
    let company  = inputs[1]?.value || ''
    let from     = inputs[2]?.value || ''
    let to       = inputs[3]?.value || ''
 
    if (!jobTitle && !company) return
 
    html += `
      <div class="cv-exp-item">
        <div class="cv-exp-top">
          <strong>${jobTitle}</strong>
          <span style="color:#888; font-size:0.82rem;">${from}${to ? ' — ' + to : ''}</span>
        </div>
        <div class="cv-company">${company}</div>
        ${desc ? `<p class="cv-text">${desc}</p>` : ''}
      </div>`
  })
 
  html += `</div>`
  return html
} 
function getEducationHTML(color, titleStyle) {
  let cards = document.querySelectorAll('#edu-entries .entry-card')
  if (cards.length === 0) return ''
 
  let html = `<div class="cv-section">
    <div class="cv-section-title" style="${titleStyle}">Education</div>`
 
  cards.forEach(card => {
    let inputs = card.querySelectorAll('input')
    let desc   = card.querySelector('textarea')?.value || ''
    let degree = inputs[0]?.value || ''
    let school = inputs[1]?.value || ''
    let from   = inputs[2]?.value || ''
    let to     = inputs[3]?.value || ''
 
    if (!degree && !school) return
 
    html += `
      <div class="cv-exp-item">
        <div class="cv-exp-top">
          <strong>${degree}</strong>
          <span style="color:#888; font-size:0.82rem;">${from}${to ? ' — ' + to : ''}</span>
        </div>
        <div class="cv-company">${school}</div>
        ${desc ? `<p class="cv-text">${desc}</p>` : ''}
      </div>`
  })
 
  html += `</div>`
  return html
} 
function getSkillsHTML(color, titleStyle) {
  let skillsVal = document.getElementById('f-skills')?.value || ''
  if (!skillsVal.trim()) return ''
 
  let skills = skillsVal.split(',').map(s => s.trim()).filter(s => s)
  if (skills.length === 0) return ''
 
  let html = `<div class="cv-section">
    <div class="cv-section-title" style="${titleStyle}">Skills</div>
    <div class="cv-skills-grid">`
 
  skills.forEach(skill => {
    html += `<span class="cv-skill-tag">${skill}</span>`
  })
 
  html += `</div></div>`
  return html
}
  
function getLangHTML(color, titleStyle) {
  let cards = document.querySelectorAll('#lang-entries .entry-card')
  if (cards.length === 0) return ''
 
  let html = `<div class="cv-section">
    <div class="cv-section-title" style="${titleStyle}">Languages</div>
    <div class="cv-skills-grid">`
 
  cards.forEach(card => {
    let lang  = card.querySelector('input')?.value || ''
    let level = card.querySelector('select')?.value || ''
    if (!lang) return
    html += `<span class="cv-skill-tag">${lang}${level ? ' — ' + level : ''}</span>`
  })
 
  html += `</div></div>`
  return html
}