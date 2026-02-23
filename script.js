// Toggle department section
function toggleDept(id) {
  const el = document.getElementById(id);
  if (el) el.classList.toggle('open');
}

// Expand all departments
function expandAll() {
  document.querySelectorAll('.dept-section').forEach(s => s.classList.add('open'));
  updateButtons(true);
}

// Collapse all departments
function collapseAll() {
  document.querySelectorAll('.dept-section').forEach(s => s.classList.remove('open'));
  updateButtons(false);
}

// Update button active states
function updateButtons(expanded) {
  const btns = document.querySelectorAll('.controls .btn');
  btns[0].classList.toggle('active', expanded);
  btns[1].classList.toggle('active', !expanded);
}

// Highlight card on click
function highlight(card) {
  document.querySelectorAll('.card').forEach(c => {
    c.style.boxShadow = '';
    c.style.borderColor = '';
  });
  card.style.boxShadow = '0 0 30px rgba(59,130,246,0.4)';
  card.style.borderColor = 'rgba(59,130,246,0.6)';
  setTimeout(() => {
    card.style.boxShadow = '';
    card.style.borderColor = '';
  }, 2000);
}

// Intersection Observer for fade-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.addEventListener('DOMContentLoaded', () => {
  // Observe department sections for scroll animation
  document.querySelectorAll('.dept-section').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });

  // Observe support chips
  document.querySelectorAll('.support-chip').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(15px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.08}s, transform 0.5s ease ${i * 0.08}s`;
    observer.observe(el);
  });
});
