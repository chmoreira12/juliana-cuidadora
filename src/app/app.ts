import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

export const CONTACT_NUMBER = '5521988981412';

export function whatsappLink(message = 'Olá, Juliana! Gostaria de saber mais sobre seus serviços de cuidado.'): string {
  return 'https://wa.me/' + CONTACT_NUMBER + '?text=' + encodeURIComponent(message);
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  readonly menuOpen = signal(false);
  readonly contact = whatsappLink();
  readonly shifts = [
    { label: 'Diários', symbol: '☼', description: 'Acompanhamento durante o dia, respeitando os horários e as necessidades da rotina.' },
    { label: 'Noturnos', symbol: '☾', description: 'Presença e atenção durante a noite, trazendo mais tranquilidade à família.' },
    { label: 'Fixos', symbol: '↻', description: 'Plantões recorrentes, com horários combinados para dar continuidade ao cuidado.' },
  ];
  shiftLink(label: string): string {
    return whatsappLink('Olá, Juliana! Gostaria de saber mais sobre seus plantões ' + label.toLowerCase() + '.');
  }
  closeMenu(): void { this.menuOpen.set(false); }
}
