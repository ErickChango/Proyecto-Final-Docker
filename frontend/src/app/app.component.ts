import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); min-height: 100vh; padding: 20px; display: flex; align-items: center; justify-content: center;">
      <div style="background: white; border-radius: 20px; padding: 50px; max-width: 600px; text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,0.2);">
        <h1 style="color: #667eea; font-size: 3rem; margin-bottom: 20px;">🎮 Game Library Manager</h1>
        <p style="font-size: 1.2rem; color: #666; margin-bottom: 30px;">Sistema de Gestión de Medios con Docker</p>
        <div style="background: #e8f5e9; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
          <p style="color: #4caf50; font-weight: bold; margin: 0;">✅ Angular Funcionando</p>
        </div>
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-top: 30px;">
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px;">
            <h3 style="color: #667eea; margin: 0;">4</h3>
            <p style="color: #666; font-size: 0.9rem; margin: 5px 0 0 0;">Servicios</p>
          </div>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px;">
            <h3 style="color: #667eea; margin: 0;">Docker</h3>
            <p style="color: #666; font-size: 0.9rem; margin: 5px 0 0 0;">Compose</p>
          </div>
          <div style="background: #f8f9fa; padding: 20px; border-radius: 10px;">
            <h3 style="color: #667eea; margin: 0;">CI/CD</h3>
            <p style="color: #666; font-size: 0.9rem; margin: 5px 0 0 0;">GitHub</p>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: []
})
export class AppComponent {
  title = 'Game Library Manager';
}
