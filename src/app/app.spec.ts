import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { App, CONTACT_NUMBER, whatsappLink } from './app';

describe('Portfólio Juliana Souza', () => {
  it('usa o número internacional informado', () => {
    expect(CONTACT_NUMBER).toBe('5521988981412');
    expect(new URL(whatsappLink()).pathname).toBe('/5521988981412');
  });
  it('codifica corretamente a mensagem', () => {
    const mensagem = 'Olá, Juliana! Plantão noturno.';
    expect(new URL(whatsappLink(mensagem)).searchParams.get('text')).toBe(mensagem);
  });
  it('exibe as especialidades, plantões e contato', async () => {
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('h1')).toBeTruthy();
    expect(el.textContent).toContain('Crianças neurodivergentes');
    expect(el.textContent).toContain('Cuidado de idosos');
    expect(el.querySelectorAll('.shift-card').length).toBe(3);
    const links = Array.from(el.querySelectorAll<HTMLAnchorElement>('a[href*="wa.me"]'));
    expect(links.length).toBeGreaterThan(4);
    expect(links.every(link => new URL(link.href).pathname === '/5521988981412')).toBe(true);
  });
});
