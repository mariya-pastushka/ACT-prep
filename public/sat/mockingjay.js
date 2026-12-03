const practiceLinks = {
  'Cross-Text Connections': '/sat/cross-text-connections',
  'Text Structure and Purpose': '/sat/cross-text-connections?set=text-structure-purpose',
  'Words in Context': '/sat/cross-text-connections?set=words-in-context',
  'Transitions': '/sat/cross-text-connections?set=transitions',
  'Lines, angles, and triangles': '/sat/cross-text-connections?set=lines-angles-triangles',
  'Equivalent expressions': '/sat/cross-text-connections?set=equivalent-expressions',
  'Nonlinear equations in one variable and systems of equations': '/sat/cross-text-connections?set=nonlinear-equations',
  'Nonlinear functions': '/sat/cross-text-connections?set=nonlinear-functions',
  'Linear equations in one variable': '/sat/cross-text-connections?set=linear-equations-one-variable',
  'Linear equations in two variables': '/sat/cross-text-connections?set=linear-equations-two-variables',
  'Linear functions': '/sat/cross-text-connections?set=linear-functions',
  'Linear inequalities in one or two variables': '/sat/cross-text-connections?set=linear-inequalities',
  'Systems of two linear equations in two variables': '/sat/cross-text-connections?set=systems-of-linear-equations',
  'Area and volume': '/sat/cross-text-connections?set=area-and-volume',
  'Evaluating statistical claims: observational studies and experiments': '/sat/cross-text-connections?set=evaluating-statistical-claims',
};

const sections = [
  {
    id: 'reading',
    title: 'Reading & Writing',
    total: '2,303',
    domains: [
      ['Craft and Structure', ['Cross-Text Connections', 'Text Structure and Purpose', 'Words in Context']],
      ['Expression of Ideas', ['Rhetorical Synthesis', 'Transitions']],
      ['Information and Ideas', ['Central Ideas and Details', 'Command of Evidence (Quantitative)', 'Command of Evidence (Textual)', 'Inferences']],
      ['Standard English Conventions', ['Boundaries', 'Form, Structure, and Sense']],
    ],
  },
  {
    id: 'math',
    title: 'Math',
    total: '2,022',
    domains: [
      ['Advanced Math', ['Equivalent expressions', 'Nonlinear equations in one variable and systems of equations', 'Nonlinear functions']],
      ['Algebra', ['Linear equations in one variable', 'Linear equations in two variables', 'Linear functions', 'Linear inequalities in one or two variables', 'Systems of two linear equations in two variables']],
      ['Geometry and Trigonometry', ['Area and volume', 'Circles', 'Lines, angles, and triangles', 'Right triangles and trigonometry']],
      ['Problem-Solving and Data Analysis', ['Evaluating statistical claims: observational studies and experiments', 'Inference from sample statistics and margin of error', 'One-variable data: distributions and measures of center and spread', 'Percentages', 'Probability and conditional probability', 'Ratios, rates, proportional relationships, and units', 'Two-variable data: models and scatterplots']],
    ],
  },
];

const root = document.getElementById('skill-sections');

for (const { id, title, total, domains } of sections) {
  const section = document.createElement('section');
  section.className = `skill-section skill-section-${id}`;
  section.innerHTML = `
    <header class="skill-heading">
      <h2><label><input type="checkbox" class="section-check"> <span>${title}</span></label></h2>
      <span class="skill-total">${total} questions</span>
    </header>
    <div class="skill-domains"></div>
  `;
  const domainGrid = section.querySelector('.skill-domains');
  const sectionCheck = section.querySelector('.section-check');
  const groups = [];
  let active;

  for (let offset = 0; offset < domains.length; offset += 2) {
    const row = document.createElement('div');
    row.className = 'skill-row';
    const panels = [];
    for (const [name, labels] of domains.slice(offset, offset + 2)) {
      const key = `${id}-skills-${groups.length}`;
      const domain = document.createElement('article');
      domain.className = 'skill-domain';
      domain.innerHTML = `
        <h3><label><input type="checkbox"> <span>${name}</span></label></h3>
        <button type="button" aria-label="Choose skills for ${name}" aria-expanded="false" aria-controls="${key}">Choose skills <span aria-hidden="true"></span></button>
      `;
      const panel = document.createElement('div');
      panel.id = key;
      panel.className = 'skill-panel';
      panel.inert = true;
      panel.innerHTML = `
        <div class="skill-panel-clip">
          <fieldset>
            <legend>${name}</legend>
            ${labels.map((label) => `
              <div class="skill-option">
                <label><input type="checkbox"> <span>${label}</span></label>
                ${practiceLinks[label] ? `<a href="${practiceLinks[label]}" aria-label="Practice ${label}">Practice</a>` : ''}
              </div>
            `).join('')}
          </fieldset>
        </div>
      `;
      const button = domain.querySelector('button');
      const checkbox = domain.querySelector('input');
      const skills = Array.from(panel.querySelectorAll('input'));
      groups.push({ checkbox, skills });

      button.addEventListener('click', () => {
        const wasOpen = active?.button === button;
        if (active) {
          active.button.setAttribute('aria-expanded', 'false');
          active.panel.inert = true;
          active.panel.classList.remove('is-open');
          active = undefined;
        }
        if (!wasOpen) {
          button.setAttribute('aria-expanded', 'true');
          panel.inert = false;
          panel.classList.add('is-open');
          active = { button, panel };
        }
      });

      checkbox.addEventListener('change', () => {
        for (const skill of skills) skill.checked = checkbox.checked;
        updateChecks();
      });
      panel.addEventListener('change', updateChecks);
      row.append(domain);
      panels.push(panel);
    }
    row.append(...panels);
    domainGrid.append(row);
  }

  function updateChecks() {
    for (const { checkbox, skills } of groups) {
      checkbox.checked = skills.every((skill) => skill.checked);
      checkbox.indeterminate = !checkbox.checked && skills.some((skill) => skill.checked);
    }
    sectionCheck.checked = groups.every(({ checkbox }) => checkbox.checked);
    sectionCheck.indeterminate = !sectionCheck.checked &&
      groups.some(({ checkbox }) => checkbox.checked || checkbox.indeterminate);
  }

  sectionCheck.addEventListener('change', () => {
    for (const { skills } of groups) {
      for (const skill of skills) skill.checked = sectionCheck.checked;
    }
    updateChecks();
  });
  root.append(section);
}
