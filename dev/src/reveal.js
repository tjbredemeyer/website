// Contact targets are assembled only when a person clicks.
// The pieces are base64 fragments. They are not the address or the booking URL.

const EMAIL_PARTS = ['dGpA', 'dGVp', 'Y29y', 'LmNv', 'bQ=='];
const BOOK_PARTS = [
  'aHR0cHM=',
  'Oi8vbWU=',
  'ZXRpbmc=',
  'cy5odWI=',
  'c3BvdC4=',
  'Y29tL3Q=',
  'amJyZWQ=',
  'ZW1leWU=',
  'ci9vbmU=',
  'LW9uLW8=',
  'bmU=',
];
const SUBJECT_PARTS = ['Qm9vaw==', 'IFRKIA==', 'dG8gcw==', 'cGVhaw=='];

function join(parts) {
  let value = '';
  for (let i = 0; i < parts.length; i += 1) {
    value += atob(parts[i]);
  }
  return value;
}

function follow(url, blank) {
  const anchor = document.createElement('a');
  anchor.href = url;
  if (blank) {
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
  }
  anchor.click();
}

export function openBooking() {
  follow(join(BOOK_PARTS), true);
}

export function openEmail(withSubject) {
  let href = `mailto:${join(EMAIL_PARTS)}`;
  if (withSubject) {
    href += `?subject=${encodeURIComponent(join(SUBJECT_PARTS))}`;
  }
  follow(href, false);
}
