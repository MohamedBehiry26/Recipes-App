import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ASideComponent } from "./a-side/a-side.component";
import { AllProdComponent } from "./all-prod/all-prod.component";
import { FooterComponent } from "./footer/footer.component";
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-root',
  imports: [ASideComponent, AllProdComponent, FooterComponent,FormsModule,RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'recipe';
}
