const icons={
  play:'<path d="M16 1 20 11 30 16 20 21 16 31 12 21 2 16 12 11Z"/><path d="m13 11 9 5-9 5Z" fill="currentColor" stroke="none"/><path d="m6 6 3 3m14 14 3 3M6 26l3-3M23 9l3-3"/>',
  portrait:'<path d="M7 27c1-5 4-6 7-8v-2c-4-4-3-11 2-11s6 7 2 11v2c3 2 6 3 7 8M5 24V8l4-4h14l4 4v16l-4 4H9Z"/><path d="m11 21 5 4 5-4M16 25v3"/>',
  book:'<path d="M16 9C12 6 7 5 2 6v19c5-1 10 0 14 3 4-3 9-4 14-3V6c-5-1-10 0-14 3Zm0 0v18M5 10q4-.5 8 2M5 14q4-.4 8 2M5 18q4-.4 8 2m6-8q3-2 8-2m-8 6q3-2 8-2m-8 6q3-2 8-2"/>',
  gear:'<path d="M13 2h6l1 4 3 1 4-1 3 5-3 3v4l3 3-3 5-4-1-3 1-1 4h-6l-1-4-3-1-4 1-3-5 3-3v-4l-3-3 3-5 4 1 3-1Z"/><circle cx="16" cy="16" r="5.8"/>',
  audio:'<path d="M3 12h5l8-7v22l-8-7H3zM21 11c3 2 3 8 0 10m4-14c6 5 6 13 0 18"/>',
  silent:'<path d="M3 12h5l8-7v22l-8-7H3zM21 12l8 8m0-8-8 8"/>',
  full:'<path d="M4 13V5h9m6 0h9v8m0 6v8h-9m-6 0H4v-8"/>',small:'<path d="M12 4v8H4m16-8v8h8m0 8h-8v8m-8 0v-8H4"/>',
  back:'<path d="M15 5 4 16l11 11M4 16h25M17 12l5 4-5 4"/>',right:'<path d="m11 5 11 11-11 11"/>',left:'<path d="M21 5 10 16l11 11"/>',close:'<path d="m6 6 20 20M6 26 26 6"/>',
  lantern:'<circle cx="16" cy="4" r="2.4"/><path d="M6 12h20l-8-5h-4ZM8 13l2 12h12l2-12M8 25h16M12 28l4 2 4-2M16 15l-2 6 2 2 2-2z"/>',
  gate:'<path d="M2 29h28M5 28V10Q16-4 27 10v18M9 28V12Q16 3 23 12v16M16 8v21M9 16h14m-14 6h14"/>',
  hatch:'<ellipse cx="16" cy="21" rx="14" ry="7"/><path d="M2 21 8 7q9-7 16 0l6 14M6 19h20M6 23h20"/>',
  seal:'<path d="M16 2 29 16 16 30 3 16Z M9 16l7-7 7 7-7 7z"/><circle cx="16" cy="16" r="2" fill="currentColor"/>',
  plus:'<path d="M12 3h8v9h9v8h-9v9h-8v-9H3v-8h9z"/>',
  eye:'<path d="M1 16Q16-3 31 16 16 35 1 16Z"/><circle cx="16" cy="16" r="6"/><path d="m16 12-2 4 2 4 2-4Z" fill="currentColor"/>',
  box:'<path d="M3 10 16 3l13 7v14l-13 6-13-6ZM3 10l13 6 13-6M16 16v14M10 6l13 7v6"/>',
  hunter:'<path d="M4 4 16 10 28 4l-3 17-9 9-9-9ZM8 13l5 3-3 1zM24 13l-5 3 3 1zM16 11v12"/>',
  heart:'<path d="M16 28C-9 12 6-3 16 9c10-12 25 3 0 19Z"/><path d="M4 17h7l2-4 3 7 3-5h8"/>',
  wind:'<path d="M3 11h14c7 0 6-9 1-8q-3 0-3 4M6 16h19c7 0 6-9 1-8M2 21h15c6 0 6 8 1 8q-3 0-3-4"/>',
  tide:'<path d="M2 11Q8 3 15 10T30 9M2 17q6-8 13-1t15-1M2 23q6-8 13-1t15-1"/>',
  rank:'<path d="M16 1 29 9v13L16 31 3 22V9ZM16 5 6 11v9l10 7 10-7v-9Z"/><path d="M10 22h12m-9-2 1-6h4l1 6M12 13l4-4 4 4zm-4 3 3-1m10 0 3 1M16 8V6"/>',
  flag:'<path d="M7 29V4m0 2c8-7 10 5 21-1v13c-11 6-13-6-21 1"/>',
  compass:'<circle cx="16" cy="16" r="12"/><path d="m22 9-4 9-9 4 5-9zM16 1v5m0 20v5M1 16h5m20 0h5"/>',
  enter:'<path d="M27 6v13H4l8 8M4 19l8-8"/>',
  check:'<path d="m5 17 7 7L27 8"/>',
  swap:'<path d="M3 11h25l-6-6m6 16H3l6 6"/>',
  pause:'<path d="M10 6v20M22 6v20" stroke-width="4"/>',
  moon:'<path d="M26 21A12 12 0 0 1 11 5 12 12 0 1 0 26 21Z"/><path d="M21 2v12m-6-6h12"/>'
}
export function icon(name,size=24,cls=''){
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 32 32" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" fill="none" aria-hidden="true">${icons[name]||icons.seal}</svg>`
}
export const ornament='<span class="orn" aria-hidden="true"><i></i><b></b><i></i></span>'
export const button=(key,title,symbol='play',cls='')=>`<button data-do="${key}" class="gild ${cls}">${icon(symbol)}<span>${title}</span><i></i></button>`
export const tiny=(key,title,symbol)=>`<button class="tiny" data-do="${key}" title="${title}" aria-label="${title}">${icon(symbol,21)}</button>`
