import { Component, signal, computed, effect, ChangeDetectionStrategy, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SessionTimerService } from '../../core/services/session-timer.service';

@Component({
  selector: 'app-reading-session',
  standalone: true,
  imports: [CommonModule],
  // We still use OnPush to prevent legacy Zone.js checks
  changeDetection: ChangeDetectionStrategy.OnPush, 
  providers: [SessionTimerService],
  template: `
       <div style="border: 1px solid #ccc; padding: 1rem; margin-bottom: 1rem; border-radius: 8px; width: 300px;">
      <!-- Modern Angular 17+ uses signal inputs -->
      <h3>{{ bookTitle }}</h3> 
      
      <p style="font-size: 1.5rem; font-weight: bold;">
        Timer: {{ timerService.timeElapsed() }}s
      </p>

      <button (click)="timerService.start()">Start Reading</button>
      <button (click)="timerService.stop()">Pause</button>
    </div>
  `,
  styles: [`.session-card { padding: 20px; border: 1px solid #ccc; border-radius: 8px; max-width: 300px; }`]
})
export class ReadingSessionComponent {
  // 1. WritableSignal: Holds a value and allows you to update it
  pagesRead = signal<number>(0);

  // 2. ComputedSignal: Derives a value from other signals. 
  // It is heavily cached. It only recalculates if pagesRead() changes.
  estimatedMinutesRemaining = computed(() => {
    const totalPages = 300; // Hardcoded for this example
    const remaining = totalPages - this.pagesRead();
    return remaining * 1.5; // Assuming 1.5 minutes per page
  });

  @Input() bookTitle!: string;

  // We inject our local instance
  protected timerService = inject(SessionTimerService);

  ngOnInit() {
    this.timerService.start();
  }

  constructor() {
    // 3. Effect: Runs side-effects when a tracked signal changes.
    // This is perfect for logging, or saving to local storage. 
    // It automatically knows to track pagesRead() because we called it inside the function.
    effect(() => {
      console.log(`[Audit] User has now read ${this.pagesRead()} pages.`);
    });
  }

  logPage() {
    // Update the signal. In older Angular, you would just do this.pagesRead++
    // Now, we use the .update() method to mutate the signal safely.
    this.pagesRead.update(current => current + 1);
  }

  resetSession() {
    // .set() completely overwrites the signal value without caring about the previous state
    this.pagesRead.set(0);
  }

  ngOnDestroy() {
    // Clean up to prevent memory leaks when the component leaves the DOM
    this.timerService.stop();
  }
}