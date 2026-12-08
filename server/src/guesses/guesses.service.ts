import { Injectable } from '@nestjs/common';
import { LocationService } from '../location/location.service';
import { CreateGuessDto } from './dto/create-guess.dto';
import { calculateDistance } from './utils/calculateDistance';
import { calculatePoints } from './utils/calculatePoints';

@Injectable()
export class GuessesService {
  constructor(private locationService: LocationService) {}

  create(dto: CreateGuessDto) {
    const location = this.locationService.findById(dto.locationId);
    const guess = { lat: dto.lat, lng: dto.lng }; //front
    const realLocation = { lat: location.lat, lng: location.lng };
    const distanceKm = calculateDistance(guess, realLocation);

    const points = calculatePoints(distanceKm);

    return {
      distanceKm: Math.round(distanceKm * 10) / 10, //later
      points,
      location,
    };
  }
}
