import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 20px;">
      <div style="background: white; border-radius: 20px; padding: 50px; max-width: 800px; margin: 0 auto; text-align: center;">
        <h1 style="color: #667eea; font-size: 3rem; margin-bottom: 20px;">🎮 Game Library Manager</h1>
        <p style="font-size: 1.5rem; color: #666;">¡Angular está funcionando!</p>
        <p style="margin-top: 30px; color: #999;">Si ves este mensaje, Angular se inicializó correctamente</p>
      </div>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'Game Library Manager';
}
