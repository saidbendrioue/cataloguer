import { Component, OnInit, inject } from '@angular/core';
import { CardModule } from 'primeng/card';
import { VersionService } from '../../services/version.service';
import { Version } from '../../models/version';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CardModule],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss'
})
export class HomePage implements OnInit {
  private readonly versionService = inject(VersionService);

  version: Version | null = null;
  error: string | null = null;

  ngOnInit(): void {
    this.versionService.getVersion().subscribe({
      next: (version) => {
        this.version = version;
      },
      error: () => {
        this.error = 'Unable to load version information.';
      }
    });
  }
}
