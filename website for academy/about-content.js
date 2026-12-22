module.exports = ({banner,section,title}) => {
  const list = items => `<ul class="about-list">${items.map(item=>`<li>${item}</li>`).join('')}</ul>`;
  const labelled = items => list(items.map(([label,description])=>`<strong>${label}:</strong> ${description}`));
  return banner('About BEST ACADEMY','Empowering Minds. Inspiring Futures.')
    + section(`<div class="split about-intro"><div>${title('Our academy','An introduction to BEST ACADEMY')}
      <p>At BEST ACADEMY, we believe that education is the foundation of a brighter future. Our academy is dedicated to providing quality education that helps students develop knowledge, confidence, creativity, and essential life skills.</p>
      <p>We create a supportive and inspiring learning environment where every student is encouraged to explore their potential, ask questions, and achieve their goals.</p>
      <p>Our educational approach combines academic excellence, practical learning, discipline, and strong values to prepare students for future opportunities.</p>
      </div><figure><img class="split-image" src="assets/learning.jpg" alt="Illustrative classroom" loading="lazy"><figcaption>Illustrative classroom</figcaption></figure></div>`)
    + `<section class="section section-soft"><div class="wrap about-columns"><div><div class="eyebrow">Our direction</div><h2>Our Vision</h2><p>To become a trusted educational institution that empowers students with knowledge, skills, confidence, and values to succeed in an ever-changing world.</p></div>
      <div><h2>Our Mission</h2>${list(['Provide high-quality and accessible education.','Encourage creativity and critical thinking.','Develop students’ academic and personal skills.','Promote discipline, integrity, and responsibility.','Create a positive and inclusive learning environment.','Prepare students for future academic and career opportunities.'])}</div></div></section>`
    + section(`<div class="about-reading">${title('Our principles','Our Educational Philosophy')}
      <p>At BEST ACADEMY, we believe every student has unique abilities and the potential to succeed.</p>
      <p>Our educational philosophy focuses on understanding rather than memorization, practical learning, continuous improvement, and individual development.</p>
      <p>We encourage students to think independently, learn through experience, and develop a lifelong interest in education.</p></div>`)
    + `<section class="section section-soft"><div class="wrap about-columns"><div><h2>Our Teaching Approach</h2><p>Our teaching approach is designed to make learning simple, engaging, and effective.</p><p>We focus on:</p>
      ${labelled([['Student-centred learning','Understanding individual learning needs.'],['Practical education','Connecting theoretical concepts with real-life examples.'],['Interactive classrooms','Encouraging discussions and active participation.'],['Individual guidance','Supporting students who need additional assistance.'],['Regular assessments','Monitoring progress and identifying areas for improvement.'],['Skill development','Building communication, teamwork, and problem-solving abilities.']])}</div>
      <div><h2>Why Choose BEST ACADEMY?</h2>${list(['Quality-focused education','Supportive learning environment','Individual student attention','Practical and interactive teaching','Academic and personal development','Focus on discipline and core values','Future-oriented learning','Continuous student guidance'])}</div></div></section>`
    + section(`<div class="about-reading">${title('Student development','Our Commitment to Students')}
      <p>At BEST ACADEMY, our commitment goes beyond academic achievement. We aim to develop confident, responsible, knowledgeable, and independent individuals.</p>
      <p>We believe in supporting every student’s learning journey, celebrating their progress, and helping them overcome challenges.</p>
      <p>Our goal is to inspire students to achieve their dreams and become successful contributors to society.</p></div>`)
    + `<section class="section section-soft"><div class="wrap"><h2>Our Core Values</h2><div class="values-grid">${[['Excellence','Striving for continuous improvement.'],['Integrity','Practising honesty and responsibility.'],['Respect','Valuing every individual.'],['Innovation','Encouraging new ideas and creativity.'],['Discipline','Building strong habits and responsibility.'],['Growth','Supporting lifelong learning.']].map(([h,p])=>`<div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div></div></section>`;
};
