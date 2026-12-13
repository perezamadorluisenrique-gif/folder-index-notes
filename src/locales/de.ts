import type { Messages } from '../i18n.ts';

const de: Messages = {
  'command.updateThis': 'Ordnerindex dieser Notiz aktualisieren',
  'command.updateAll': 'Indizes in allen Ordnern erstellen oder aktualisieren',

  'notice.none': 'Hier gibt es nichts zu indizieren: Der Ordner ist ausgeschlossen, leer oder konnte nicht aktualisiert werden.',
  'notice.updated': 'Ordnerindex aktualisiert.',
  'notice.noFolders': 'Keine Ordner mit Notizen zum Indizieren.',
  'notice.counts': 'Indizes: {created} erstellt, {updated} aktualisiert, {same} bereits aktuell.',

  'confirm.title': 'Ordnerindizes aktualisieren',
  'confirm.message': 'Dadurch wird in {count} Ordnern eine Indexnotiz erstellt oder aktualisiert. Nur der Teil zwischen den Ordnerindex-Markierungen ändert sich; alles andere, was du in eine Indexnotiz geschrieben hast, bleibt erhalten.',
  'confirm.cancel': 'Abbrechen',
  'confirm.continue': 'Fortfahren',

  'settings.autoUpdate.name': 'Indizes aktuell halten',
  'settings.autoUpdate.desc': 'Aktualisiert die Indexnotiz eines Ordners, wenn darin Notizen hinzugefügt, entfernt oder umbenannt werden.',
  'settings.autoCreate.name': 'Fehlende Indizes erstellen',
  'settings.autoCreate.desc': 'Erstellt auch in Ordnern ohne Indexnotiz eine. Standardmäßig aus: Nutze den Befehl, um sie einmalig zu erstellen.',
  'settings.name.name': 'Name der Indexnotiz',
  'settings.name.desc': 'Verwende {token} für den Ordnernamen. Eine Änderung benennt bereits vorhandene Indizes nicht um.',
  'settings.order.name': 'Reihenfolge',
  'settings.order.asc': 'A bis Z',
  'settings.order.desc': 'Z bis A',
  'settings.foldersHeading.name': 'Überschrift für Ordner',
  'settings.notesHeading.name': 'Überschrift für Notizen',
  'settings.heading.desc': 'Leer lassen für eine einfache Liste.',
  'settings.excluded.name': 'Ausgeschlossene Ordner',
  'settings.excluded.desc': 'Eines pro Zeile. Mit /* am Ende werden auch die Unterordner übersprungen, zum Beispiel {example}.',
};

export default de;
