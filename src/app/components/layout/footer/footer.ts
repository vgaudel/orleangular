import { Component, inject } from '@angular/core';
import { PreferenceService } from '../../../services/preference-service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {

  // On fait une injection de dépendance avec PreferenceService
  preferences = inject(PreferenceService);

}
