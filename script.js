const WORKOUT_CONFIG = {
  'endurance-volume': {
    paceRatio: { min: 1.14, max: 1.29 },
    hrRatio: { min: 0.85, max: 0.89 },
  },
  'endurance-speed': {
    paceRatio: { min: 1.06, max: 1.13 },
    hrRatio: { min: 0.9, max: 0.93 },
  },
  speed: {
    paceRatio: { min: 0.97, max: 1.05 },
    hrRatio: { min: 0.95, max: 1.02 },
  },
  'long-run': {
    paceRatio: { min: 1.14, max: 1.29 },
    hrRatio: { min: 0.85, max: 0.89 },
  },
  'short-interval': {
    paceRatio: { min: 0.9, max: 0.96 },
    hrRatio: { min: 1.03, max: 1.06 },
    note:
      'עם התקדמות, ניתן לשלב גם מאמצים מהירים יותר (Zone 5c: מהיר מ-90% ומעל 106% מה-LTHR).',
  },
  tempo: {
    paceRatio: { min: 0.99, max: 1.05 },
    hrRatio: { min: 0.95, max: 0.99 },
  },
  'long-interval': {
    paceRatio: { min: 0.97, max: 1.05 },
    hrRatio: { min: 0.95, max: 1.02 },
  },
};

const form = document.querySelector('#test-form');
const resultsSection = document.querySelector('#results');
const resetButton = document.querySelector('#reset-button');

function parsePace(value) {
  if (!value) return NaN;
  const cleaned = value.trim().replace(',', '.');
  if (cleaned.includes(':')) {
    const [minPart, secPart] = cleaned.split(':');
    const minutes = Number(minPart);
    const seconds = Number(secPart ?? '0');
    if (Number.isNaN(minutes) || Number.isNaN(seconds)) return NaN;
    return minutes * 60 + seconds;
  }

  const minutesDecimal = Number(cleaned);
  if (Number.isNaN(minutesDecimal)) return NaN;
  return minutesDecimal * 60;
}

function formatPace(seconds) {
  const rounded = Math.round(seconds);
  const minutes = Math.floor(rounded / 60);
  const secs = String(rounded % 60).padStart(2, '0');
  return `${String(minutes).padStart(2, '0')}:${secs} דק׳/ק"מ`;
}

function formatPaceRange(basePaceSeconds, range) {
  if (!range) return '';
  const { min, max } = range;
  const formatValue = (ratio) => formatPace(basePaceSeconds * ratio);

  if (min != null && max != null) {
    return `${formatValue(min)} - ${formatValue(max)}`;
  }

  if (min != null) {
    return `מהיר מ-${formatValue(min)}`;
  }

  if (max != null) {
    return `איטי מ-${formatValue(max)}`;
  }

  return '';
}

function formatHrRange(ltHr, range) {
  if (!range) return '';
  const { min, max } = range;
  const formatValue = (ratio) => Math.round(ltHr * ratio);

  if (min != null && max != null) {
    return `${formatValue(min)} - ${formatValue(max)} ל"ד`;
  }

  if (min != null) {
    return `מעל ${formatValue(min)} ל"ד`;
  }

  if (max != null) {
    return `מתחת ל-${formatValue(max)} ל"ד`;
  }

  return '';
}

function updateWorkouts(basePaceSeconds, ltHr) {
  Object.entries(WORKOUT_CONFIG).forEach(([key, config]) => {
    const paceField = document.querySelector(`[data-field="${key}-pace"]`);
    const hrField = document.querySelector(`[data-field="${key}-hr"]`);
    const noteField = document.querySelector(`[data-note="${key}"]`);

    if (paceField) {
      paceField.textContent = formatPaceRange(basePaceSeconds, config.paceRatio);
    }

    if (hrField) {
      hrField.textContent = formatHrRange(ltHr, config.hrRatio);
    }

    if (noteField) {
      noteField.textContent = config.note ?? '';
    }
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const avgHr = Number(document.querySelector('#avg-hr').value);
  const paceInput = document.querySelector('#avg-pace').value;
  const paceSeconds = parsePace(paceInput);

  if (!avgHr || Number.isNaN(avgHr) || Number.isNaN(paceSeconds)) {
    alert('נא להזין ערכים תקינים לכל השדות.');
    return;
  }

  const ltHr = avgHr;
  updateWorkouts(paceSeconds, ltHr);

  resultsSection.classList.remove('hidden');
  resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

resetButton.addEventListener('click', () => {
  form.reset();
  resultsSection.classList.add('hidden');
  document.querySelectorAll('[data-field]').forEach((element) => {
    element.textContent = '';
  });
  document.querySelectorAll('[data-note]').forEach((element) => {
    element.textContent = '';
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
