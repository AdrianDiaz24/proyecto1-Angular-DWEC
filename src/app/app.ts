import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet],
  // AQUÍ ESTABA EL ERROR: Ahora apuntamos a tus archivos cortos
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements AfterViewInit {
  title = 'Práctica DOM Angular';
  items: string[] = ['Elemento 1', 'Elemento 2'];
  inputText = '';

  @ViewChild('content') contentRef!: ElementRef;

  ngAfterViewInit() {
    if (this.contentRef) {
      const browser = this.detectBrowser();
      this.contentRef.nativeElement.style.backgroundColor =
        browser === 'Chrome' ? 'lightblue' : 'lightgreen';

      this.contentRef.nativeElement.textContent += ' (Modificado dinámicamente)';
    }
  }

  addItem() {
    this.items.push(`Elemento ${this.items.length + 1}`);
  }

  onInputChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.inputText = target.value;
  }

  detectBrowser(): string {
    const userAgent = navigator.userAgent;
    if (userAgent.includes('Chrome') && !userAgent.includes('Edg')) {
      return 'Chrome';
    } else if (userAgent.includes('Firefox')) {
      return 'Firefox';
    } else if (userAgent.includes('Edg')) {
      return 'Edge';
    }
    return 'Otro';
  }
}
