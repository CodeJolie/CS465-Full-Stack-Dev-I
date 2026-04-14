import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Trip } from '../trip.service';

@Component({
  selector: 'app-trip-card',
  templateUrl: './trip-card.component.html',
  styleUrls: ['./trip-card.component.css']
})
export class TripCardComponent {
  @Input() trip!: Trip;
  @Output() edit = new EventEmitter<Trip>();
  @Output() delete = new EventEmitter<string>();

  onEdit() {
    this.edit.emit(this.trip);
  }

  onDelete() {
    this.delete.emit(this.trip.id);
  }
}