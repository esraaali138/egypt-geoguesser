import { Controller, Get } from '@nestjs/common';
import { LocationService } from './location.service';

@Controller('locations')
export class LocationController {
  constructor(private locationService: LocationService) {}

  @Get()
  getLocationRandon() {
    return this.locationService.getRandom();
  }
}
