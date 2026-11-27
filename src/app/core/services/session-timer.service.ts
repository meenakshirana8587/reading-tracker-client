import { Injectable, signal } from '@angular/core';

// We do NOT use providedIn: 'root' here. We want isolated instances.
@Injectable()
export class SessionTimerService {
  timeElapsed = signal(0);
  private intervalId: any;

  start() {
    this.intervalId = setInterval(() => {
      this.timeElapsed.update(t => t + 1);
    }, 1000);
  }

  stop() {
    clearInterval(this.intervalId);
  }
}