
const savingGroups = [
  {
    name: 'Sabiti Saving Group',
    description: 'For students in female residences who want to set saving targets, put money aside regularly and work towards shared goals.',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeqnAkc-TRKyhS3fr-xSdYDywX6EkGNKq9EbGUZr2_SY8GtaA/viewform'
  },
  {
    name: 'NursingStudentsSACCO',
    description: 'For nursing students saving towards course materials, clinical placement costs and unexpected expenses.',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSfi-AgGt75YJ7nf0mUTr2aTfwy3h3tWnC_yMVunac8nrgHQbA/viewform'
  },
  {
    name: 'LawLove Saving Group',
    description: 'For law students who want to save together for books, academic expenses and other goals.',
    formUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSd6j7r9Orv4MiX4KjELUsLEDfIU95V8EJdrM-KiQVTHUW4M-A/viewform'
  }
];

const groupsList = document.querySelector('#groups-list');

// Display saving groups
savingGroups.forEach((group, index) => {
  const card = document.createElement('article');
  card.className = 'saving-group-card';

  const number = document.createElement('span');
  number.className = 'saving-group-number';
  number.textContent = String(index + 1).padStart(2, '0');

  const title = document.createElement('h4');
  title.textContent = group.name;

  const description = document.createElement('p');
  description.textContent = group.description;

  const link = document.createElement('a');
  link.className = 'group-action';
  link.textContent = 'Join the group';
  link.href = group.formUrl;

  link.setAttribute(
    'aria-label',
    `Open ${group.name} interest form`
  );

  card.append(
    number,
    title,
    description,
    link
  );

  groupsList.append(card);
});
