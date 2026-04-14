import { Component, OnInit } from '@angular/core';
import { TripService, Trip } from '../trip.service';

@Component({
  selector: 'app-trip-list',
  templateUrl: './trip-list.component.html',
  styleUrls: ['./trip-list.component.css']
})
export class TripListComponent implements OnInit {
  trips: Trip[] = [];
  editingTrip: Trip | null = null;
  newTrip: Trip = { id: '', destination: '', name: '', length: '', startDate: '', resort: '', perPerson: 0 };

  constructor(private tripService: TripService) { }

  ngOnInit(): void {
    this.loadTrips();
  }

  loadTrips() {
    this.tripService.getTrips().subscribe(data => this.trips = data);
  }

  addTrip() {
    this.tripService.addTrip(this.newTrip).subscribe(() => {
      this.loadTrips();
      this.newTrip = { id: '', destination: '', name: '', length: '', startDate: '', resort: '', perPerson: 0 };
    });
  }

  editTrip(trip: Trip) {
    this.editingTrip = { ...trip };
  }

  updateTrip() {
    if (this.editingTrip) {
      this.tripService.updateTrip(this.editingTrip.id, this.editingTrip).subscribe(() => {
        this.loadTrips();
        this.editingTrip = null;
      });
    }
  }

  deleteTrip(tripId: string) {
    if (confirm('Are you sure you want to delete this trip?')) {
      this.tripService.deleteTrip(tripId).subscribe(() => this.loadTrips());
    }
  }

  cancelEdit() {
    this.editingTrip = null;
  }
}